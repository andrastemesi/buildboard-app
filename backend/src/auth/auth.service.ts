import {
  ConflictException,
  Injectable,
  UnauthorizedException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { RegisterDto } from './dto/register.dto';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto';
import { UsernameGeneratorService } from '../utils/username-generator.service';
import { AntiAbuseService } from './services/anti-abuse.service';
import { Request } from 'express';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly usernameGenerator: UsernameGeneratorService,
    private readonly antiAbuse: AntiAbuseService,
  ) {}

  async register(registerDto: RegisterDto, req?: Request) {
    const { email, password } = registerDto;

    // Initial anti-abuse checks (only suspicious IP check)
    if (req) {
      try {
        // Check for suspicious IPs
        if (this.antiAbuse.isSuspicious(req)) {
          throw new BadRequestException('Registration temporarily blocked due to suspicious activity.');
        }
      } catch (error) {
        // Re-throw BadRequestException as-is, catch any other anti-abuse errors
        if (error instanceof BadRequestException) {
          throw error;
        }
        throw new BadRequestException('Registration temporarily unavailable. Please try again later.');
      }
    }

    try {
      const existingUser = await this.prisma.user.findUnique({ where: { email } });
      if (existingUser) {
        if (req) {
          this.antiAbuse.logFailedRegistration(req, email, 'Email already exists');
        }
        throw new ConflictException('User with this email already exists');
      }

      // Check successful registration limit only after validating the request can succeed
      if (req) {
        if (!this.antiAbuse.checkSuccessfulRegistrations(req)) {
          throw new BadRequestException('Too many accounts created recently. Please try again later.');
        }
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      const username = await this.usernameGenerator.generateUniqueUsername();

      const user = await this.prisma.user.create({
        data: {
          email,
          password: hashedPassword,
          username,
        },
      });

      // Record successful registration
      if (req) {
        try {
          this.antiAbuse.recordSuccessfulRegistration(req, email);
        } catch (error) {
          // Log but don't fail the registration if recording fails
          console.error('Failed to record successful registration:', error);
        }
      }

      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { password: _, ...result } = user;
      return result;
    } catch (error) {
      if (req && !(error instanceof ConflictException) && !(error instanceof BadRequestException)) {
        try {
          this.antiAbuse.logFailedRegistration(req, email, error.message || 'Unknown error');
        } catch (loggingError) {
          // Don't let logging errors affect the main error
          console.error('Failed to log registration attempt:', loggingError);
        }
      }
      throw error;
    }
  }

  async login(loginDto: LoginDto, req?: Request) {
    const { email, password } = loginDto;

    // Email-based anti-abuse check (more restrictive per email)
    try {
      if (!this.antiAbuse.checkEmailLoginAttempt(email)) {
        throw new BadRequestException('Too many login attempts for this email. Please try again later.');
      }
    } catch (error) {
      // Re-throw BadRequestException as-is, catch any other anti-abuse errors
      if (error instanceof BadRequestException) {
        throw error;
      }
      throw new BadRequestException('Login temporarily unavailable. Please try again later.');
    }

    try {
      const user = await this.prisma.user.findUnique({ where: { email } });
      if (!user) {
        if (req) {
          try {
            this.antiAbuse.logFailedLogin(req, email, 'User not found');
          } catch (loggingError) {
            console.error('Failed to log login attempt:', loggingError);
          }
        }
        throw new UnauthorizedException('Invalid credentials');
      }

      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (!isPasswordValid) {
        if (req) {
          try {
            this.antiAbuse.logFailedLogin(req, email, 'Invalid password');
          } catch (loggingError) {
            console.error('Failed to log login attempt:', loggingError);
          }
        }
        throw new UnauthorizedException('Invalid credentials');
      }

      const payload = { sub: user.id, email: user.email };
      return {
        access_token: await this.jwtService.signAsync(payload),
      };
    } catch (error) {
      if (req && !(error instanceof UnauthorizedException) && !(error instanceof BadRequestException)) {
        try {
          this.antiAbuse.logFailedLogin(req, email, error.message || 'Unknown error');
        } catch (loggingError) {
          console.error('Failed to log login attempt:', loggingError);
        }
      }
      throw error;
    }
  }
}
