import { Test, TestingModule } from '@nestjs/testing';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { ChangePasswordDto } from './dto/change-password.dto';
import { UpdateMarketingDto } from './dto/update-marketing.dto';
import { NotFoundException, ConflictException, UnauthorizedException } from '@nestjs/common';

const mockUsersService = {
  getProfile: jest.fn(),
  updateProfile: jest.fn(),
  changePassword: jest.fn(),
  updateMarketing: jest.fn(),
};

const mockJwtAuthGuard = {
  canActivate: jest.fn(() => true),
};

describe('UsersController', () => {
  let controller: UsersController;
  let usersService: UsersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsersController],
      providers: [{ provide: UsersService, useValue: mockUsersService }],
    })
      .overrideGuard(JwtAuthGuard)
      .useValue(mockJwtAuthGuard)
      .compile();

    controller = module.get<UsersController>(UsersController);
    usersService = module.get<UsersService>(UsersService);
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('getProfile', () => {
    it('should call the service with the correct userId', async () => {
      const mockUser = { userId: 1, email: 'test@example.com' };
      const mockRequest = { user: mockUser };
      const expectedProfile = {
        id: 1,
        email: 'test@example.com',
        username: 'testuser',
        profilePicture: null,
        support: false,
        marketing: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockUsersService.getProfile.mockResolvedValue(expectedProfile);

      const result = await controller.getProfile(mockRequest);

      expect(result).toEqual(expectedProfile);
      expect(usersService.getProfile).toHaveBeenCalledWith(1);
    });
  });

  describe('getProfile (service call)', () => {
    it('should return user profile from service', async () => {
      const userId = 1;
      const mockRequest = { user: { userId } };
      const expectedProfile = {
        id: 1,
        email: 'test@example.com',
        username: 'testuser',
        profilePicture: null,
        support: false,
        marketing: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockUsersService.getProfile.mockResolvedValue(expectedProfile);

      const result = await controller.getProfile(mockRequest);

      expect(result).toEqual(expectedProfile);
      expect(usersService.getProfile).toHaveBeenCalledWith(userId);
    });

    it('should handle NotFoundException from service', async () => {
      const userId = 999;
      const mockRequest = { user: { userId } };

      mockUsersService.getProfile.mockRejectedValue(new NotFoundException('User not found'));

      await expect(controller.getProfile(mockRequest)).rejects.toThrow(NotFoundException);
      expect(usersService.getProfile).toHaveBeenCalledWith(userId);
    });
  });

  describe('updateProfile', () => {
    it('should update user profile successfully', async () => {
      const userId = 1;
      const mockRequest = { user: { userId } };
      const updateProfileDto: UpdateProfileDto = {
        username: 'newusername',
        profilePicture: 'https://example.com/avatar.jpg',
      };
      const updatedProfile = {
        id: 1,
        email: 'test@example.com',
        username: 'newusername',
        profilePicture: 'https://example.com/avatar.jpg',
        support: false,
        marketing: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockUsersService.updateProfile.mockResolvedValue(updatedProfile);

      const result = await controller.updateProfile(mockRequest, updateProfileDto);

      expect(result).toEqual(updatedProfile);
      expect(usersService.updateProfile).toHaveBeenCalledWith(userId, updateProfileDto);
    });

    it('should handle ConflictException when username is taken', async () => {
      const userId = 1;
      const mockRequest = { user: { userId } };
      const updateProfileDto: UpdateProfileDto = {
        username: 'takenusername',
      };

      mockUsersService.updateProfile.mockRejectedValue(new ConflictException('Username is not available'));

      await expect(controller.updateProfile(mockRequest, updateProfileDto)).rejects.toThrow(ConflictException);
      expect(usersService.updateProfile).toHaveBeenCalledWith(userId, updateProfileDto);
    });

    it('should handle NotFoundException when user does not exist', async () => {
      const userId = 999;
      const mockRequest = { user: { userId } };
      const updateProfileDto: UpdateProfileDto = {
        username: 'newusername',
      };

      mockUsersService.updateProfile.mockRejectedValue(new NotFoundException('User not found'));

      await expect(controller.updateProfile(mockRequest, updateProfileDto)).rejects.toThrow(NotFoundException);
      expect(usersService.updateProfile).toHaveBeenCalledWith(userId, updateProfileDto);
    });

    it('should update profile with only profilePicture', async () => {
      const userId = 1;
      const mockRequest = { user: { userId } };
      const updateProfileDto: UpdateProfileDto = {
        profilePicture: 'https://example.com/new-avatar.jpg',
      };
      const updatedProfile = {
        id: 1,
        email: 'test@example.com',
        username: 'testuser',
        profilePicture: 'https://example.com/new-avatar.jpg',
        support: false,
        marketing: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockUsersService.updateProfile.mockResolvedValue(updatedProfile);

      const result = await controller.updateProfile(mockRequest, updateProfileDto);

      expect(result).toEqual(updatedProfile);
      expect(usersService.updateProfile).toHaveBeenCalledWith(userId, updateProfileDto);
    });
  });

  describe('changePassword', () => {
    it('should change password successfully', async () => {
      const userId = 1;
      const mockRequest = { user: { userId } };
      const changePasswordDto: ChangePasswordDto = {
        currentPassword: 'oldpassword',
        newPassword: 'newpassword123',
      };
      const expectedResponse = { message: 'Password changed successfully' };

      mockUsersService.changePassword.mockResolvedValue(expectedResponse);

      const result = await controller.changePassword(mockRequest, changePasswordDto);

      expect(result).toEqual(expectedResponse);
      expect(usersService.changePassword).toHaveBeenCalledWith(userId, changePasswordDto);
    });

    it('should handle UnauthorizedException when current password is incorrect', async () => {
      const userId = 1;
      const mockRequest = { user: { userId } };
      const changePasswordDto: ChangePasswordDto = {
        currentPassword: 'wrongpassword',
        newPassword: 'newpassword123',
      };

      mockUsersService.changePassword.mockRejectedValue(new UnauthorizedException('Current password is incorrect'));

      await expect(controller.changePassword(mockRequest, changePasswordDto)).rejects.toThrow(UnauthorizedException);
      expect(usersService.changePassword).toHaveBeenCalledWith(userId, changePasswordDto);
    });

    it('should handle NotFoundException when user does not exist', async () => {
      const userId = 999;
      const mockRequest = { user: { userId } };
      const changePasswordDto: ChangePasswordDto = {
        currentPassword: 'oldpassword',
        newPassword: 'newpassword123',
      };

      mockUsersService.changePassword.mockRejectedValue(new NotFoundException('User not found'));

      await expect(controller.changePassword(mockRequest, changePasswordDto)).rejects.toThrow(NotFoundException);
      expect(usersService.changePassword).toHaveBeenCalledWith(userId, changePasswordDto);
    });

    it('should handle password validation through DTO', async () => {
      const userId = 1;
      const mockRequest = { user: { userId } };
      const changePasswordDto: ChangePasswordDto = {
        currentPassword: 'oldpassword',
        newPassword: 'newpassword123',
      };
      const expectedResponse = { message: 'Password changed successfully' };

      mockUsersService.changePassword.mockResolvedValue(expectedResponse);

      const result = await controller.changePassword(mockRequest, changePasswordDto);

      expect(result).toEqual(expectedResponse);
      expect(usersService.changePassword).toHaveBeenCalledWith(userId, changePasswordDto);
    });
  });

  describe('updateMarketing', () => {
    it('should update marketing preference to true successfully', async () => {
      const userId = 1;
      const mockRequest = { user: { userId } };
      const updateMarketingDto: UpdateMarketingDto = {
        marketing: true,
      };
      const updatedProfile = {
        id: 1,
        email: 'test@example.com',
        username: 'testuser',
        profilePicture: null,
        support: false,
        marketing: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockUsersService.updateMarketing.mockResolvedValue(updatedProfile);

      const result = await controller.updateMarketing(mockRequest, updateMarketingDto);

      expect(result).toEqual(updatedProfile);
      expect(usersService.updateMarketing).toHaveBeenCalledWith(userId, updateMarketingDto);
    });

    it('should update marketing preference to false successfully', async () => {
      const userId = 1;
      const mockRequest = { user: { userId } };
      const updateMarketingDto: UpdateMarketingDto = {
        marketing: false,
      };
      const updatedProfile = {
        id: 1,
        email: 'test@example.com',
        username: 'testuser',
        profilePicture: null,
        support: false,
        marketing: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockUsersService.updateMarketing.mockResolvedValue(updatedProfile);

      const result = await controller.updateMarketing(mockRequest, updateMarketingDto);

      expect(result).toEqual(updatedProfile);
      expect(usersService.updateMarketing).toHaveBeenCalledWith(userId, updateMarketingDto);
    });

    it('should handle NotFoundException when user does not exist', async () => {
      const userId = 999;
      const mockRequest = { user: { userId } };
      const updateMarketingDto: UpdateMarketingDto = {
        marketing: true,
      };

      mockUsersService.updateMarketing.mockRejectedValue(new NotFoundException('User not found'));

      await expect(controller.updateMarketing(mockRequest, updateMarketingDto)).rejects.toThrow(NotFoundException);
      expect(usersService.updateMarketing).toHaveBeenCalledWith(userId, updateMarketingDto);
    });
  });

  describe('Authentication Guard', () => {
    it('should be protected by JWT Auth Guard', () => {
      const methodGuards = Reflect.getMetadata('__guards__', UsersController.prototype.getProfile);
      expect(methodGuards).toBeDefined();
      expect(methodGuards).toContain(JwtAuthGuard);
    });
  });
}); 