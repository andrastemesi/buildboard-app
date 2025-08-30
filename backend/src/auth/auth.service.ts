import {
  ConflictException,
  Injectable,
  UnauthorizedException,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { RegisterDto } from './dto/register.dto';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto';
import { UsernameGeneratorService } from '../utils/username-generator.service';
import { AntiAbuseService } from './services/anti-abuse.service';
import { EmailService } from '../email/email.service';
import { EmailNormalizerService } from '../utils/email-normalizer.service';
import { Request } from 'express';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly usernameGenerator: UsernameGeneratorService,
    private readonly antiAbuse: AntiAbuseService,
    private readonly emailService: EmailService,
    private readonly emailNormalizer: EmailNormalizerService,
  ) {}

  async register(registerDto: RegisterDto, req?: Request) {
    const { email, password } = registerDto;
    
    // Normalize Gmail addresses for storage (other emails unchanged)
    const normalizedEmail = this.emailNormalizer.normalizeForStorage(email);

    // Initial anti-abuse checks (only suspicious IP check)
    if (req) {
      try {
        // Check for suspicious IPs
        if (await this.antiAbuse.isSuspicious(req)) {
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
      const existingUser = await this.prisma.user.findUnique({ where: { email: normalizedEmail } });
      if (existingUser) {
        if (req) {
          await this.antiAbuse.logFailedRegistration(req, email, 'Email already exists');
        }
        throw new ConflictException('User with this email already exists');
      }

      // Check successful registration limit only after validating the request will succeed
      // This prevents counting failed attempts (duplicate emails) as successful registrations
      if (req) {
        if (!(await this.antiAbuse.checkSuccessfulRegistrations(req))) {
          throw new BadRequestException('Too many accounts created recently. Please try again later.');
        }
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      const username = await this.usernameGenerator.generateUniqueUsername();

      const user = await this.prisma.user.create({
        data: {
          email: normalizedEmail,
          password: hashedPassword,
          username,
        },
      });

      // Record successful registration
      if (req) {
        try {
          await this.antiAbuse.recordSuccessfulRegistration(req, email);
        } catch (error) {
          // Log but don't fail the registration if recording fails
          console.error('Failed to record successful registration:', error);
        }
      }

      // Send verification email asynchronously
      this.emailService.sendVerificationEmail(email, user.id, user.createdAt)
        .catch(error => {
          console.error('Failed to send verification email:', error);
        });

      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { password: _, ...result } = user;
      return result;
    } catch (error) {
      if (req && !(error instanceof ConflictException) && !(error instanceof BadRequestException)) {
        try {
          await this.antiAbuse.logFailedRegistration(req, email, error.message || 'Unknown error');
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

    // Normalize Gmail addresses for lookup (other emails unchanged)
    const normalizedEmail = this.emailNormalizer.normalizeForStorage(email);

    // Email-based anti-abuse check (more restrictive per email)
    try {
      if (!(await this.antiAbuse.checkEmailLoginAttempt(email))) {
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
      const user = await this.prisma.user.findUnique({ where: { email: normalizedEmail } });
      if (!user) {
        if (req) {
          try {
            await this.antiAbuse.logFailedLogin(req, email, 'User not found');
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
            await this.antiAbuse.logFailedLogin(req, email, 'Invalid password');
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
          await this.antiAbuse.logFailedLogin(req, email, error.message || 'Unknown error');
        } catch (loggingError) {
          console.error('Failed to log login attempt:', loggingError);
        }
      }
      throw error;
    }
  }

  async verifyEmail(userId: number) {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
      throw new NotFoundException('User not found');
    }

    if (user.emailVerified) {
      return { message: 'Email already verified' };
    }

    await this.prisma.user.update({
      where: { id: userId },
      data: { emailVerified: true },
    });

    return { message: 'Email verified successfully' };
  }

  async verifyEmailByEmail(email: string, timestampSuffix: string) {
    // Normalize Gmail addresses for lookup (other emails unchanged)
    const normalizedEmail = this.emailNormalizer.normalizeForStorage(email);
    
    const user = await this.prisma.user.findUnique({ where: { email: normalizedEmail } });
    if (!user) {
      throw new NotFoundException('User not found');
    }

    // Verify the timestamp suffix matches the user's creation time
    const createdAtUnix = Math.floor(user.createdAt.getTime() / 1000);
    const expectedSuffix = createdAtUnix.toString().slice(-4);
    
    if (timestampSuffix !== expectedSuffix) {
      throw new NotFoundException('Invalid verification link');
    }

    if (user.emailVerified) {
      return { message: 'Email already verified' };
    }

    await this.prisma.user.update({
      where: { email: normalizedEmail },
      data: { emailVerified: true },
    });

    return { message: 'Email verified successfully' };
  }
}