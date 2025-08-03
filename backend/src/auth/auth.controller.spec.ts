import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

// Mock AuthService
const mockAuthService = {
  register: jest.fn(),
  login: jest.fn(),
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
      ],
    }).compile();

    controller = module.get<AuthController>(AuthController);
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
}); 