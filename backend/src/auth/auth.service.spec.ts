import { Test, TestingModule } from '@nestjs/testing';
import { ConflictException, UnauthorizedException, BadRequestException, NotFoundException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { AuthService } from './auth.service';
import { PrismaService } from '../prisma/prisma.service';
import { UsernameGeneratorService } from '../utils/username-generator.service';
import { AntiAbuseService } from './services/anti-abuse.service';
import { EmailService } from '../email/email.service';
import { EmailNormalizerService } from '../utils/email-normalizer.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

// Mock bcrypt
jest.mock('bcrypt');
const mockBcrypt = bcrypt as jest.Mocked<typeof bcrypt>;

describe('AuthService', () => {
  let service: AuthService;
  let prismaService: jest.Mocked<PrismaService>;
  let jwtService: jest.Mocked<JwtService>;
  let usernameGenerator: jest.Mocked<UsernameGeneratorService>;
  let antiAbuse: jest.Mocked<AntiAbuseService>;
  let emailService: jest.Mocked<EmailService>;
  let emailNormalizer: jest.Mocked<EmailNormalizerService>;

  beforeEach(async () => {
    const mockPrismaService = {
      user: {
        findUnique: jest.fn() as any,
        create: jest.fn() as any,
        update: jest.fn() as any,
      },
    } as any;

    const mockJwtService = {
      signAsync: jest.fn(),
    };

    const mockUsernameGenerator = {
      generateUniqueUsername: jest.fn(),
    };

    const mockAntiAbuse = {
      isSuspicious: jest.fn(),
      logFailedRegistration: jest.fn(),
      checkSuccessfulRegistrations: jest.fn(),
      recordSuccessfulRegistration: jest.fn(),
      checkEmailLoginAttempt: jest.fn(),
      logFailedLogin: jest.fn(),
    };

    const mockEmailService = {
      sendVerificationEmail: jest.fn(),
    };

    const mockEmailNormalizer = {
      normalizeForStorage: jest.fn().mockImplementation((email) => email), // Default: return email as-is
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: PrismaService, useValue: mockPrismaService },
        { provide: JwtService, useValue: mockJwtService },
        { provide: UsernameGeneratorService, useValue: mockUsernameGenerator },
        { provide: AntiAbuseService, useValue: mockAntiAbuse },
        { provide: EmailService, useValue: mockEmailService },
        { provide: EmailNormalizerService, useValue: mockEmailNormalizer },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
    prismaService = module.get(PrismaService) as any;
    jwtService = module.get(JwtService);
    usernameGenerator = module.get(UsernameGeneratorService);
    antiAbuse = module.get(AntiAbuseService);
    emailService = module.get(EmailService);
    emailNormalizer = module.get(EmailNormalizerService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('email normalization', () => {
    describe('register', () => {
      const mockRequest = {
        ip: '127.0.0.1',
        headers: { 'user-agent': 'test-agent' },
      } as any;

      beforeEach(() => {
        antiAbuse.isSuspicious.mockResolvedValue(false);
        antiAbuse.checkSuccessfulRegistrations.mockResolvedValue(true);
        usernameGenerator.generateUniqueUsername.mockResolvedValue('testuser123');
        mockBcrypt.hash.mockResolvedValue('hashedpassword' as never);
        emailService.sendVerificationEmail.mockResolvedValue();
        (prismaService.user.findUnique as any).mockResolvedValue(null);
      });

      it('should normalize Gmail addresses during registration', async () => {
        const registerDto: RegisterDto = {
          email: 'Test.User+alias@Gmail.com',
          password: 'password123',
        };

        emailNormalizer.normalizeForStorage.mockReturnValue('testuser@gmail.com');
        const mockUser = {
          id: 1,
          email: 'testuser@gmail.com',
          username: 'testuser123',
          password: 'hashedpassword',
          emailVerified: false,
        };
        (prismaService.user.create as any).mockResolvedValue(mockUser as any);

        await service.register(registerDto, mockRequest);

        expect(emailNormalizer.normalizeForStorage).toHaveBeenCalledWith('Test.User+alias@Gmail.com');
        expect(prismaService.user.findUnique).toHaveBeenCalledWith({ where: { email: 'testuser@gmail.com' } });
        expect(prismaService.user.create).toHaveBeenCalledWith({
          data: {
            email: 'testuser@gmail.com',
            password: 'hashedpassword',
            username: 'testuser123',
          },
        });
      });

      it('should not normalize non-Gmail addresses during registration', async () => {
        const registerDto: RegisterDto = {
          email: 'test.user+alias@yahoo.com',
          password: 'password123',
        };

        emailNormalizer.normalizeForStorage.mockReturnValue('test.user+alias@yahoo.com');
        const mockUser = {
          id: 1,
          email: 'test.user+alias@yahoo.com',
          username: 'testuser123',
          password: 'hashedpassword',
          emailVerified: false,
        };
        (prismaService.user.create as any).mockResolvedValue(mockUser as any);

        await service.register(registerDto, mockRequest);

        expect(emailNormalizer.normalizeForStorage).toHaveBeenCalledWith('test.user+alias@yahoo.com');
        expect(prismaService.user.findUnique).toHaveBeenCalledWith({ where: { email: 'test.user+alias@yahoo.com' } });
        expect(prismaService.user.create).toHaveBeenCalledWith({
          data: {
            email: 'test.user+alias@yahoo.com',
            password: 'hashedpassword',
            username: 'testuser123',
          },
        });
      });
    });

    describe('login', () => {
      const mockRequest = {
        ip: '127.0.0.1',
        headers: { 'user-agent': 'test-agent' },
      } as any;

      beforeEach(() => {
        antiAbuse.checkEmailLoginAttempt.mockResolvedValue(true);
        mockBcrypt.compare.mockResolvedValue(true as never);
        jwtService.signAsync.mockResolvedValue('jwt-token');
      });

      it('should normalize Gmail addresses during login', async () => {
        const loginDto: LoginDto = {
          email: 'Test.User+alias@Gmail.com',
          password: 'password123',
        };

        emailNormalizer.normalizeForStorage.mockReturnValue('testuser@gmail.com');
        const mockUser = {
          id: 1,
          email: 'testuser@gmail.com',
          password: 'hashedpassword',
          emailVerified: true,
        };
        (prismaService.user.findUnique as any).mockResolvedValue(mockUser as any);

        await service.login(loginDto, mockRequest);

        expect(emailNormalizer.normalizeForStorage).toHaveBeenCalledWith('Test.User+alias@Gmail.com');
        expect(prismaService.user.findUnique).toHaveBeenCalledWith({ where: { email: 'testuser@gmail.com' } });
      });

      it('should not normalize non-Gmail addresses during login', async () => {
        const loginDto: LoginDto = {
          email: 'test.user+alias@yahoo.com',
          password: 'password123',
        };

        emailNormalizer.normalizeForStorage.mockReturnValue('test.user+alias@yahoo.com');
        const mockUser = {
          id: 1,
          email: 'test.user+alias@yahoo.com',
          password: 'hashedpassword',
          emailVerified: true,
        };
        (prismaService.user.findUnique as any).mockResolvedValue(mockUser as any);

        await service.login(loginDto, mockRequest);

        expect(emailNormalizer.normalizeForStorage).toHaveBeenCalledWith('test.user+alias@yahoo.com');
        expect(prismaService.user.findUnique).toHaveBeenCalledWith({ where: { email: 'test.user+alias@yahoo.com' } });
      });
    });

    describe('verifyEmailByEmail', () => {
      it('should normalize Gmail addresses during email verification', async () => {
        emailNormalizer.normalizeForStorage.mockReturnValue('testuser@gmail.com');
        const mockUser = {
          id: 1,
          email: 'testuser@gmail.com',
          emailVerified: false,
          createdAt: new Date('2023-08-25T10:30:00.000Z'),
        };
        (prismaService.user.findUnique as any).mockResolvedValue(mockUser as any);
        (prismaService.user.update as any).mockResolvedValue({ ...mockUser, emailVerified: true } as any);

        const expectedTimestamp = Math.floor(mockUser.createdAt.getTime() / 1000).toString().slice(-4);
        await service.verifyEmailByEmail('Test.User+alias@Gmail.com', expectedTimestamp);

        expect(emailNormalizer.normalizeForStorage).toHaveBeenCalledWith('Test.User+alias@Gmail.com');
        expect(prismaService.user.findUnique).toHaveBeenCalledWith({ where: { email: 'testuser@gmail.com' } });
        expect(prismaService.user.update).toHaveBeenCalledWith({
          where: { email: 'testuser@gmail.com' },
          data: { emailVerified: true },
        });
      });

      it('should not normalize non-Gmail addresses during email verification', async () => {
        emailNormalizer.normalizeForStorage.mockReturnValue('test.user+alias@yahoo.com');
        const mockUser = {
          id: 1,
          email: 'test.user+alias@yahoo.com',
          emailVerified: false,
          createdAt: new Date('2023-08-25T10:30:00.000Z'),
        };
        (prismaService.user.findUnique as any).mockResolvedValue(mockUser as any);
        (prismaService.user.update as any).mockResolvedValue({ ...mockUser, emailVerified: true } as any);

        const expectedTimestamp = Math.floor(mockUser.createdAt.getTime() / 1000).toString().slice(-4);
        await service.verifyEmailByEmail('test.user+alias@yahoo.com', expectedTimestamp);

        expect(emailNormalizer.normalizeForStorage).toHaveBeenCalledWith('test.user+alias@yahoo.com');
        expect(prismaService.user.findUnique).toHaveBeenCalledWith({ where: { email: 'test.user+alias@yahoo.com' } });
        expect(prismaService.user.update).toHaveBeenCalledWith({
          where: { email: 'test.user+alias@yahoo.com' },
          data: { emailVerified: true },
        });
      });
    });
  });

  describe('register', () => {
    const registerDto: RegisterDto = {
      email: 'test@example.com',
      password: 'password123',
    };

    const mockRequest = {
      ip: '127.0.0.1',
      headers: { 'user-agent': 'test-agent' },
    } as any;

    beforeEach(() => {
      antiAbuse.isSuspicious.mockResolvedValue(false);
      antiAbuse.checkSuccessfulRegistrations.mockResolvedValue(true);
      usernameGenerator.generateUniqueUsername.mockResolvedValue('testuser123');
      mockBcrypt.hash.mockResolvedValue('hashedpassword' as never);
      emailService.sendVerificationEmail.mockResolvedValue();
    });

    it('should register a new user successfully', async () => {
      (prismaService.user.findUnique as any).mockResolvedValue(null);
      const mockUser = {
        id: 1,
        email: 'test@example.com',
        username: 'testuser123',
        password: 'hashedpassword',
        emailVerified: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      (prismaService.user.create as any).mockResolvedValue(mockUser as any);

      const result = await service.register(registerDto, mockRequest);

      expect(prismaService.user.findUnique).toHaveBeenCalledWith({ where: { email: 'test@example.com' } });
      expect(usernameGenerator.generateUniqueUsername).toHaveBeenCalled();
      expect(mockBcrypt.hash).toHaveBeenCalledWith('password123', 10);
      expect(prismaService.user.create).toHaveBeenCalledWith({
        data: {
          email: 'test@example.com',
          password: 'hashedpassword',
          username: 'testuser123',
        },
      });
      expect(emailService.sendVerificationEmail).toHaveBeenCalledWith('test@example.com', 1, expect.any(Date));
      expect(result).toEqual({
        id: 1,
        email: 'test@example.com',
        username: 'testuser123',
        emailVerified: false,
        createdAt: expect.any(Date),
        updatedAt: expect.any(Date),
      });
    });

    it('should register without request object', async () => {
      (prismaService.user.findUnique as any).mockResolvedValue(null);
      const mockUser = {
        id: 1,
        email: 'test@example.com',
        username: 'testuser123',
        password: 'hashedpassword',
        emailVerified: false,
      };
      (prismaService.user.create as any).mockResolvedValue(mockUser as any);

      const result = await service.register(registerDto);

      expect(result).toEqual(expect.objectContaining({
        id: 1,
        email: 'test@example.com',
        username: 'testuser123',
        emailVerified: false,
      }));
      expect(emailService.sendVerificationEmail).toHaveBeenCalled();
    });

    it('should handle email service failure gracefully', async () => {
      (prismaService.user.findUnique as any).mockResolvedValue(null);
      const mockUser = {
        id: 1,
        email: 'test@example.com',
        username: 'testuser123',
        password: 'hashedpassword',
        emailVerified: false,
      };
      (prismaService.user.create as any).mockResolvedValue(mockUser as any);
      emailService.sendVerificationEmail.mockRejectedValue(new Error('Email service error'));
      
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation();

      const result = await service.register(registerDto, mockRequest);

      expect(result).toEqual(expect.objectContaining({
        id: 1,
        email: 'test@example.com',
      }));
      expect(consoleSpy).toHaveBeenCalledWith('Failed to send verification email:', expect.any(Error));
      
      consoleSpy.mockRestore();
    });

    it('should throw ConflictException if user already exists', async () => {
      (prismaService.user.findUnique as any).mockResolvedValue({ id: 1, email: 'test@example.com' } as any);

      await expect(service.register(registerDto, mockRequest)).rejects.toThrow(ConflictException);
      expect(antiAbuse.logFailedRegistration).toHaveBeenCalledWith(mockRequest, 'test@example.com', 'Email already exists');
    });

    it('should throw BadRequestException if IP is suspicious', async () => {
      antiAbuse.isSuspicious.mockResolvedValue(true);

      await expect(service.register(registerDto, mockRequest)).rejects.toThrow(BadRequestException);
    });

    it('should throw BadRequestException if too many successful registrations', async () => {
      (prismaService.user.findUnique as any).mockResolvedValue(null);
      antiAbuse.checkSuccessfulRegistrations.mockResolvedValue(false);

      await expect(service.register(registerDto, mockRequest)).rejects.toThrow(BadRequestException);
    });
  });

  describe('login', () => {
    const loginDto: LoginDto = {
      email: 'test@example.com',
      password: 'password123',
    };

    const mockRequest = {
      ip: '127.0.0.1',
      headers: { 'user-agent': 'test-agent' },
    } as any;

    beforeEach(() => {
      antiAbuse.checkEmailLoginAttempt.mockResolvedValue(true);
      mockBcrypt.compare.mockResolvedValue(true as never);
      jwtService.signAsync.mockResolvedValue('jwt-token');
    });

    it('should login user successfully', async () => {
      const mockUser = {
        id: 1,
        email: 'test@example.com',
        password: 'hashedpassword',
        emailVerified: false,
      };
      (prismaService.user.findUnique as any).mockResolvedValue(mockUser as any);

      const result = await service.login(loginDto, mockRequest);

      expect(prismaService.user.findUnique).toHaveBeenCalledWith({ where: { email: 'test@example.com' } });
      expect(mockBcrypt.compare).toHaveBeenCalledWith('password123', 'hashedpassword');
      expect(jwtService.signAsync).toHaveBeenCalledWith({ sub: 1, email: 'test@example.com' });
      expect(result).toEqual({ access_token: 'jwt-token' });
    });

    it('should login user with verified email', async () => {
      const mockUser = {
        id: 1,
        email: 'test@example.com',
        password: 'hashedpassword',
        emailVerified: true,
      };
      (prismaService.user.findUnique as any).mockResolvedValue(mockUser as any);

      const result = await service.login(loginDto, mockRequest);

      expect(result).toEqual({ access_token: 'jwt-token' });
    });

    it('should throw UnauthorizedException if user not found', async () => {
      (prismaService.user.findUnique as any).mockResolvedValue(null);

      await expect(service.login(loginDto, mockRequest)).rejects.toThrow(UnauthorizedException);
      expect(antiAbuse.logFailedLogin).toHaveBeenCalledWith(mockRequest, 'test@example.com', 'User not found');
    });

    it('should throw UnauthorizedException if password is invalid', async () => {
      const mockUser = { id: 1, email: 'test@example.com', password: 'hashedpassword' };
      (prismaService.user.findUnique as any).mockResolvedValue(mockUser as any);
      mockBcrypt.compare.mockResolvedValue(false as never);

      await expect(service.login(loginDto, mockRequest)).rejects.toThrow(UnauthorizedException);
      expect(antiAbuse.logFailedLogin).toHaveBeenCalledWith(mockRequest, 'test@example.com', 'Invalid password');
    });

    it('should throw BadRequestException if too many login attempts', async () => {
      antiAbuse.checkEmailLoginAttempt.mockResolvedValue(false);

      await expect(service.login(loginDto, mockRequest)).rejects.toThrow(BadRequestException);
    });
  });

  describe('verifyEmailByEmail', () => {
    it('should verify email successfully', async () => {
      const createdAt = new Date('2023-08-25T10:30:00.000Z');
      const mockUser = {
        id: 1,
        email: 'test@example.com',
        emailVerified: false,
        createdAt,
      };
      (prismaService.user.findUnique as any).mockResolvedValue(mockUser as any);
      (prismaService.user.update as any).mockResolvedValue({ ...mockUser, emailVerified: true } as any);

      const expectedTimestamp = Math.floor(createdAt.getTime() / 1000).toString().slice(-4);
      const result = await service.verifyEmailByEmail('test@example.com', expectedTimestamp);

      expect(prismaService.user.findUnique).toHaveBeenCalledWith({ where: { email: 'test@example.com' } });
      expect(prismaService.user.update).toHaveBeenCalledWith({
        where: { email: 'test@example.com' },
        data: { emailVerified: true },
      });
      expect(result).toEqual({ message: 'Email verified successfully' });
    });

    it('should return already verified message if email is already verified', async () => {
      const createdAt = new Date('2023-08-25T10:30:00.000Z');
      const mockUser = {
        id: 1,
        email: 'test@example.com',
        emailVerified: true,
        createdAt,
      };
      (prismaService.user.findUnique as any).mockResolvedValue(mockUser as any);

      const expectedTimestamp = Math.floor(createdAt.getTime() / 1000).toString().slice(-4);
      const result = await service.verifyEmailByEmail('test@example.com', expectedTimestamp);

      expect(prismaService.user.update).not.toHaveBeenCalled();
      expect(result).toEqual({ message: 'Email already verified' });
    });

    it('should throw NotFoundException if user not found', async () => {
      (prismaService.user.findUnique as any).mockResolvedValue(null);

      await expect(service.verifyEmailByEmail('nonexistent@example.com', '1234')).rejects.toThrow(NotFoundException);
    });

    it('should throw NotFoundException if timestamp does not match', async () => {
      const createdAt = new Date('2023-08-25T10:30:00.000Z');
      const mockUser = {
        id: 1,
        email: 'test@example.com',
        emailVerified: false,
        createdAt,
      };
      (prismaService.user.findUnique as any).mockResolvedValue(mockUser as any);

      const wrongTimestamp = '9999';
      await expect(service.verifyEmailByEmail('test@example.com', wrongTimestamp)).rejects.toThrow(NotFoundException);
      expect(prismaService.user.update).not.toHaveBeenCalled();
    });
  });

  describe('verifyEmail (by userId)', () => {
    it('should verify email by user ID successfully', async () => {
      const mockUser = {
        id: 1,
        email: 'test@example.com',
        emailVerified: false,
      };
      (prismaService.user.findUnique as any).mockResolvedValue(mockUser as any);
      (prismaService.user.update as any).mockResolvedValue({ ...mockUser, emailVerified: true } as any);

      const result = await service.verifyEmail(1);

      expect(prismaService.user.findUnique).toHaveBeenCalledWith({ where: { id: 1 } });
      expect(prismaService.user.update).toHaveBeenCalledWith({
        where: { id: 1 },
        data: { emailVerified: true },
      });
      expect(result).toEqual({ message: 'Email verified successfully' });
    });

    it('should return already verified message if email is already verified by user ID', async () => {
      const mockUser = {
        id: 1,
        email: 'test@example.com',
        emailVerified: true,
      };
      (prismaService.user.findUnique as any).mockResolvedValue(mockUser as any);

      const result = await service.verifyEmail(1);

      expect(prismaService.user.update).not.toHaveBeenCalled();
      expect(result).toEqual({ message: 'Email already verified' });
    });

    it('should throw NotFoundException if user not found by ID', async () => {
      (prismaService.user.findUnique as any).mockResolvedValue(null);

      await expect(service.verifyEmail(999)).rejects.toThrow(NotFoundException);
    });
  });
});