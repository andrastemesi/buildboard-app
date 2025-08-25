import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { AntiAbuseService } from './services/anti-abuse.service';

// Mock AuthService
const mockAuthService = {
  register: jest.fn(),
  login: jest.fn(),
  verifyEmailByEmail: jest.fn(),
};

// Mock AntiAbuseService
const mockAntiAbuseService = {
  checkEmailVerification: jest.fn().mockReturnValue(true),
  recordEmailVerification: jest.fn(),
};

describe('AuthController', () => {
  let controller: AuthController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        {
          provide: AuthService,
          useValue: mockAuthService,
        },
        {
          provide: AntiAbuseService,
          useValue: mockAntiAbuseService,
        },
      ],
    }).compile();

    controller = module.get<AuthController>(AuthController);
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('register', () => {
    it('should call authService.register with the correct data', async () => {
      const registerDto: RegisterDto = { email: 'test@example.com', password: 'password' };
      
      // Mock the service method to resolve successfully
      mockAuthService.register.mockResolvedValue({ 
        id: 1, 
        email: 'test@example.com', 
        username: 'testuser123',
        profilePicture: null,
        support: false,
        marketing: false,
        createdAt: new Date(),
        updatedAt: new Date()
      });

      const mockRequest = { ip: '127.0.0.1' } as any;
      await controller.register(registerDto, mockRequest);

      expect(mockAuthService.register).toHaveBeenCalledWith(registerDto, mockRequest);
    });
  });

  describe('login', () => {
    it('should call authService.login and return an access token', async () => {
      const loginDto: LoginDto = { email: 'test@example.com', password: 'password' };
      const expectedToken = { access_token: 'some-jwt-token' };
      
      // Mock the service to return a token
      mockAuthService.login.mockResolvedValue(expectedToken);
      
      const mockRequest = { ip: '127.0.0.1' } as any;
      const result = await controller.login(loginDto, mockRequest);

      expect(mockAuthService.login).toHaveBeenCalledWith(loginDto, mockRequest);
      expect(result).toEqual(expectedToken);
    });
  });

  describe('verifyEmail', () => {
    it('should verify email successfully and return success HTML', async () => {
      const email = 'test@example.com';
      const timestamp = '1234';
      mockAuthService.verifyEmailByEmail.mockResolvedValue({ message: 'Email verified successfully' });

      const mockRequest = { ip: '127.0.0.1', headers: {} } as any;
      const result = await controller.verifyEmail(email, timestamp, mockRequest);

      expect(mockAuthService.verifyEmailByEmail).toHaveBeenCalledWith(email, timestamp);
      expect(result).toContain('✅ Email verified successfully!');
      expect(result).toContain('<html>');
    });

    it('should handle already verified email', async () => {
      const email = 'test@example.com';
      const timestamp = '1234';
      mockAuthService.verifyEmailByEmail.mockResolvedValue({ message: 'Email already verified' });

      const mockRequest = { ip: '127.0.0.1', headers: {} } as any;
      const result = await controller.verifyEmail(email, timestamp, mockRequest);

      expect(mockAuthService.verifyEmailByEmail).toHaveBeenCalledWith(email, timestamp);
      expect(result).toContain('✅ Email verified successfully!');
    });

    it('should handle URL encoded email', async () => {
      const encodedEmail = 'test%40example.com';
      const decodedEmail = 'test@example.com';
      const timestamp = '1234';
      mockAuthService.verifyEmailByEmail.mockResolvedValue({ message: 'Email verified successfully' });

      const mockRequest = { ip: '127.0.0.1', headers: {} } as any;
      const result = await controller.verifyEmail(encodedEmail, timestamp, mockRequest);

      expect(mockAuthService.verifyEmailByEmail).toHaveBeenCalledWith(decodedEmail, timestamp);
      expect(result).toContain('✅ Email verified successfully!');
    });

    it('should handle email with special characters', async () => {
      const encodedEmail = 'user.name%2Btag%40example.com';
      const decodedEmail = 'user.name+tag@example.com';
      const timestamp = '1234';
      mockAuthService.verifyEmailByEmail.mockResolvedValue({ message: 'Email verified successfully' });

      const mockRequest = { ip: '127.0.0.1', headers: {} } as any;
      const result = await controller.verifyEmail(encodedEmail, timestamp, mockRequest);

      expect(mockAuthService.verifyEmailByEmail).toHaveBeenCalledWith(decodedEmail, timestamp);
      expect(result).toContain('✅ Email verified successfully!');
    });

    it('should return error HTML for invalid email format', async () => {
      const invalidEmail = 'invalid-email';
      const timestamp = '1234';

      const mockRequest = { ip: '127.0.0.1', headers: {} } as any;
      const result = await controller.verifyEmail(invalidEmail, timestamp, mockRequest);

      expect(mockAuthService.verifyEmailByEmail).not.toHaveBeenCalled();
      expect(result).toContain('❌ Invalid verification link');
      expect(result).toContain('<html>');
    });

    it('should return error HTML when service throws error', async () => {
      const email = 'test@example.com';
      const timestamp = '1234';
      mockAuthService.verifyEmailByEmail.mockRejectedValue(new Error('User not found'));

      const mockRequest = { ip: '127.0.0.1', headers: {} } as any;
      const result = await controller.verifyEmail(email, timestamp, mockRequest);

      expect(mockAuthService.verifyEmailByEmail).toHaveBeenCalledWith(email, timestamp);
      expect(result).toContain('❌ Verification failed');
      expect(result).toContain('<html>');
    });

    it('should validate email format correctly', async () => {
      const testCases = [
        { email: 'valid@example.com', shouldPass: true },
        { email: 'user.name+tag@domain.co.uk', shouldPass: true },
        { email: 'test123@test.org', shouldPass: true },
        { email: 'invalid', shouldPass: false },
        { email: '@example.com', shouldPass: false },
        { email: 'test@', shouldPass: false },
        { email: 'test.example.com', shouldPass: false },
        { email: '', shouldPass: false },
      ];

      const timestamp = '1234';
      for (const testCase of testCases) {
        mockAuthService.verifyEmailByEmail.mockClear();
        
        const mockRequest = { ip: '127.0.0.1', headers: {} } as any;
        const result = await controller.verifyEmail(testCase.email, timestamp, mockRequest);
        
        if (testCase.shouldPass) {
          expect(mockAuthService.verifyEmailByEmail).toHaveBeenCalledWith(testCase.email, timestamp);
        } else {
          expect(mockAuthService.verifyEmailByEmail).not.toHaveBeenCalled();
          expect(result).toContain('❌ Invalid verification link');
        }
      }
    });

    it('should return error HTML for invalid timestamp format', async () => {
      const email = 'test@example.com';
      const invalidTimestamp = '12a4'; // Contains non-digit
      
      const mockRequest = { ip: '127.0.0.1', headers: {} } as any;
      const result = await controller.verifyEmail(email, invalidTimestamp, mockRequest);

      expect(mockAuthService.verifyEmailByEmail).not.toHaveBeenCalled();
      expect(result).toContain('❌ Invalid verification link');
      expect(result).toContain('<html>');
    });

    it('should return error HTML for timestamp with wrong length', async () => {
      const email = 'test@example.com';
      const shortTimestamp = '123'; // Too short
      
      const mockRequest = { ip: '127.0.0.1', headers: {} } as any;
      const result = await controller.verifyEmail(email, shortTimestamp, mockRequest);

      expect(mockAuthService.verifyEmailByEmail).not.toHaveBeenCalled();
      expect(result).toContain('❌ Invalid verification link');
      expect(result).toContain('<html>');
    });
  });
}); 