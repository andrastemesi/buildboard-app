import { Test, TestingModule } from '@nestjs/testing';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { ChangePasswordDto } from './dto/change-password.dto';
import { UpdateMarketingDto } from './dto/update-marketing.dto';
import { NotFoundException, ConflictException, UnauthorizedException, BadRequestException } from '@nestjs/common';

const mockUsersService = {
  getProfile: jest.fn(),
  updateProfile: jest.fn(),
  changePassword: jest.fn(),
  updateMarketing: jest.fn(),
  reportUser: jest.fn(),
  deleteAccount: jest.fn(),
  getUserBuilds: jest.fn(),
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

  describe('reportUser', () => {
    it('should report a user successfully', async () => {
      const reporterId = 1;
      const reportedUserId = 2;
      const mockRequest = { user: { userId: reporterId } };
      const expectedResponse = { reported: true, message: 'User reported successfully' };

      mockUsersService.reportUser.mockResolvedValue(expectedResponse);

      const result = await controller.reportUser(reportedUserId.toString(), mockRequest);

      expect(result).toEqual(expectedResponse);
      expect(usersService.reportUser).toHaveBeenCalledWith(reportedUserId, reporterId);
    });

    it('should handle invalid user ID format', async () => {
      const reporterId = 1;
      const mockRequest = { user: { userId: reporterId } };

      await expect(controller.reportUser('invalid-id', mockRequest)).rejects.toThrow(BadRequestException);
      expect(usersService.reportUser).not.toHaveBeenCalled();
    });

    it('should handle NotFoundException when reported user does not exist', async () => {
      const reporterId = 1;
      const reportedUserId = 999;
      const mockRequest = { user: { userId: reporterId } };

      mockUsersService.reportUser.mockRejectedValue(new NotFoundException('User not found'));

      await expect(controller.reportUser(reportedUserId.toString(), mockRequest)).rejects.toThrow(NotFoundException);
      expect(usersService.reportUser).toHaveBeenCalledWith(reportedUserId, reporterId);
    });

    it('should handle BadRequestException when user tries to report themselves', async () => {
      const userId = 1;
      const mockRequest = { user: { userId } };

      mockUsersService.reportUser.mockRejectedValue(new BadRequestException('You cannot report yourself'));

      await expect(controller.reportUser(userId.toString(), mockRequest)).rejects.toThrow(BadRequestException);
      expect(usersService.reportUser).toHaveBeenCalledWith(userId, userId);
    });

    it('should handle BadRequestException when user already reported', async () => {
      const reporterId = 1;
      const reportedUserId = 2;
      const mockRequest = { user: { userId: reporterId } };

      mockUsersService.reportUser.mockRejectedValue(new BadRequestException('You have already reported this user'));

      await expect(controller.reportUser(reportedUserId.toString(), mockRequest)).rejects.toThrow(BadRequestException);
      expect(usersService.reportUser).toHaveBeenCalledWith(reportedUserId, reporterId);
    });

    it('should parse numeric user ID correctly', async () => {
      const reporterId = 1;
      const reportedUserId = 123;
      const mockRequest = { user: { userId: reporterId } };
      const expectedResponse = { reported: true, message: 'User reported successfully' };

      mockUsersService.reportUser.mockResolvedValue(expectedResponse);

      const result = await controller.reportUser('123', mockRequest);

      expect(result).toEqual(expectedResponse);
      expect(usersService.reportUser).toHaveBeenCalledWith(123, reporterId);
    });
  });

  describe('deleteAccount', () => {
    it('should delete user account successfully', async () => {
      const userId = 1;
      const mockRequest = { user: { userId } };
      const expectedResponse = { message: 'Account deleted successfully' };

      mockUsersService.deleteAccount.mockResolvedValue(expectedResponse);

      const result = await controller.deleteAccount(mockRequest);

      expect(result).toEqual(expectedResponse);
      expect(usersService.deleteAccount).toHaveBeenCalledWith(userId);
    });

    it('should handle NotFoundException when user does not exist', async () => {
      const userId = 999;
      const mockRequest = { user: { userId } };

      mockUsersService.deleteAccount.mockRejectedValue(new NotFoundException('User not found'));

      await expect(controller.deleteAccount(mockRequest)).rejects.toThrow(NotFoundException);
      expect(usersService.deleteAccount).toHaveBeenCalledWith(userId);
    });

    it('should handle database transaction failures', async () => {
      const userId = 1;
      const mockRequest = { user: { userId } };

      mockUsersService.deleteAccount.mockRejectedValue(new Error('Transaction failed'));

      await expect(controller.deleteAccount(mockRequest)).rejects.toThrow('Transaction failed');
      expect(usersService.deleteAccount).toHaveBeenCalledWith(userId);
    });

    it('should only allow authenticated users to delete their account', () => {
      // This test verifies the guard is applied to the endpoint
      const methodGuards = Reflect.getMetadata('__guards__', UsersController.prototype.deleteAccount);
      expect(methodGuards).toBeDefined();
      expect(methodGuards).toContain(JwtAuthGuard);
    });

    it('should extract userId from JWT token in request', async () => {
      const userId = 42;
      const mockRequest = { user: { userId, email: 'test@example.com' } };
      const expectedResponse = { message: 'Account deleted successfully' };

      mockUsersService.deleteAccount.mockResolvedValue(expectedResponse);

      await controller.deleteAccount(mockRequest);

      expect(usersService.deleteAccount).toHaveBeenCalledWith(userId);
      expect(usersService.deleteAccount).toHaveBeenCalledTimes(1);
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