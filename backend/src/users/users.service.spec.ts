import { Test, TestingModule } from '@nestjs/testing';
import { UsersService } from './users.service';
import { PrismaService } from '../prisma/prisma.service';
import { UsernameGeneratorService } from '../utils/username-generator.service';
import { NotFoundException, ConflictException, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { ChangePasswordDto } from './dto/change-password.dto';
import { UpdateMarketingDto } from './dto/update-marketing.dto';
import * as bcrypt from 'bcrypt';

jest.mock('bcrypt');

const mockPrismaService = {
  user: {
    findUnique: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  },
  userReport: {
    findUnique: jest.fn(),
    create: jest.fn(),
  },
  build: {
    deleteMany: jest.fn(),
  },
  $transaction: jest.fn(),
};

const mockUsernameGenerator = {
  isUsernameAvailable: jest.fn(),
};

describe('UsersService', () => {
  let service: UsersService;
  let prisma: PrismaService;
  let usernameGenerator: UsernameGeneratorService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
        {
          provide: UsernameGeneratorService,
          useValue: mockUsernameGenerator,
        },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
    prisma = module.get<PrismaService>(PrismaService);
    usernameGenerator = module.get<UsernameGeneratorService>(UsernameGeneratorService);
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('getProfile', () => {
    it('should return user profile', async () => {
      const userId = 1;
      const expectedUser = {
        id: 1,
        email: 'test@example.com',
        username: 'testuser',
        profilePicture: null,
        support: false,
        marketing: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockPrismaService.user.findUnique.mockResolvedValue(expectedUser);

      const result = await service.getProfile(userId);

      expect(result).toEqual(expectedUser);
      expect(prisma.user.findUnique).toHaveBeenCalledWith({
        where: { id: userId },
        select: {
          id: true,
          email: true,
          username: true,
          profilePicture: true,
          support: true,
          marketing: true,
          createdAt: true,
          updatedAt: true,
        },
      });
    });

    it('should throw NotFoundException if user does not exist', async () => {
      const userId = 999;
      mockPrismaService.user.findUnique.mockResolvedValue(null);

      await expect(service.getProfile(userId)).rejects.toThrow(NotFoundException);
      expect(prisma.user.findUnique).toHaveBeenCalledWith({
        where: { id: userId },
        select: {
          id: true,
          email: true,
          username: true,
          profilePicture: true,
          support: true,
          marketing: true,
          createdAt: true,
          updatedAt: true,
        },
      });
    });
  });

  describe('updateProfile', () => {
    const userId = 1;
    const existingUser = {
      id: 1,
      email: 'test@example.com',
      username: 'oldusername',
      profilePicture: null,
      support: false,
      marketing: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    it('should update user profile without username change', async () => {
      const updateProfileDto: UpdateProfileDto = {
        profilePicture: 'https://example.com/avatar.jpg',
      };
      const updatedUser = { ...existingUser, ...updateProfileDto };

      mockPrismaService.user.findUnique.mockResolvedValue(existingUser);
      mockPrismaService.user.update.mockResolvedValue(updatedUser);

      const result = await service.updateProfile(userId, updateProfileDto);

      expect(result).toEqual(updatedUser);
      expect(prisma.user.findUnique).toHaveBeenCalledWith({
        where: { id: userId },
      });
      expect(prisma.user.update).toHaveBeenCalledWith({
        where: { id: userId },
        data: updateProfileDto,
        select: {
          id: true,
          email: true,
          username: true,
          profilePicture: true,
          support: true,
          marketing: true,
          createdAt: true,
          updatedAt: true,
        },
      });
      expect(usernameGenerator.isUsernameAvailable).not.toHaveBeenCalled();
    });

    it('should update user profile with username change when username is available', async () => {
      const updateProfileDto: UpdateProfileDto = {
        username: 'newusername',
      };
      const updatedUser = { ...existingUser, ...updateProfileDto };

      mockPrismaService.user.findUnique.mockResolvedValue(existingUser);
      mockUsernameGenerator.isUsernameAvailable.mockResolvedValue(true);
      mockPrismaService.user.update.mockResolvedValue(updatedUser);

      const result = await service.updateProfile(userId, updateProfileDto);

      expect(result).toEqual(updatedUser);
      expect(usernameGenerator.isUsernameAvailable).toHaveBeenCalledWith('newusername');
      expect(prisma.user.update).toHaveBeenCalledWith({
        where: { id: userId },
        data: updateProfileDto,
        select: {
          id: true,
          email: true,
          username: true,
          profilePicture: true,
          support: true,
          marketing: true,
          createdAt: true,
          updatedAt: true,
        },
      });
    });

    it('should not check username availability when username is not being changed', async () => {
      const updateProfileDto: UpdateProfileDto = {
        username: 'oldusername', // Same as existing username
      };
      const updatedUser = { ...existingUser, ...updateProfileDto };

      mockPrismaService.user.findUnique.mockResolvedValue(existingUser);
      mockPrismaService.user.update.mockResolvedValue(updatedUser);

      const result = await service.updateProfile(userId, updateProfileDto);

      expect(result).toEqual(updatedUser);
      expect(usernameGenerator.isUsernameAvailable).not.toHaveBeenCalled();
    });

    it('should throw ConflictException if username is not available', async () => {
      const updateProfileDto: UpdateProfileDto = {
        username: 'takenusername',
      };

      mockPrismaService.user.findUnique.mockResolvedValue(existingUser);
      mockUsernameGenerator.isUsernameAvailable.mockResolvedValue(false);

      await expect(service.updateProfile(userId, updateProfileDto)).rejects.toThrow(ConflictException);
      expect(usernameGenerator.isUsernameAvailable).toHaveBeenCalledWith('takenusername');
      expect(prisma.user.update).not.toHaveBeenCalled();
    });

    it('should throw NotFoundException if user does not exist', async () => {
      const updateProfileDto: UpdateProfileDto = {
        username: 'newusername',
      };

      mockPrismaService.user.findUnique.mockResolvedValue(null);

      await expect(service.updateProfile(userId, updateProfileDto)).rejects.toThrow(NotFoundException);
      expect(prisma.user.update).not.toHaveBeenCalled();
      expect(usernameGenerator.isUsernameAvailable).not.toHaveBeenCalled();
    });
  });

  describe('changePassword', () => {
    const userId = 1;
    const existingUser = {
      id: 1,
      email: 'test@example.com',
      username: 'testuser',
      password: 'hashedPassword',
    };

    it('should change password successfully', async () => {
      const changePasswordDto: ChangePasswordDto = {
        currentPassword: 'oldpassword',
        newPassword: 'newpassword123',
      };

      mockPrismaService.user.findUnique.mockResolvedValue(existingUser);
      (bcrypt.compare as jest.Mock).mockResolvedValue(true);
      (bcrypt.hash as jest.Mock).mockResolvedValue('newHashedPassword');
      mockPrismaService.user.update.mockResolvedValue({ ...existingUser, password: 'newHashedPassword' });

      const result = await service.changePassword(userId, changePasswordDto);

      expect(result).toEqual({ message: 'Password changed successfully' });
      expect(prisma.user.findUnique).toHaveBeenCalledWith({
        where: { id: userId },
      });
      expect(bcrypt.compare).toHaveBeenCalledWith('oldpassword', 'hashedPassword');
      expect(bcrypt.hash).toHaveBeenCalledWith('newpassword123', 10);
      expect(prisma.user.update).toHaveBeenCalledWith({
        where: { id: userId },
        data: {
          password: 'newHashedPassword',
        },
      });
    });

    it('should throw NotFoundException if user does not exist', async () => {
      const changePasswordDto: ChangePasswordDto = {
        currentPassword: 'oldpassword',
        newPassword: 'newpassword123',
      };

      mockPrismaService.user.findUnique.mockResolvedValue(null);

      await expect(service.changePassword(userId, changePasswordDto)).rejects.toThrow(NotFoundException);
      expect(bcrypt.compare).not.toHaveBeenCalled();
      expect(bcrypt.hash).not.toHaveBeenCalled();
      expect(prisma.user.update).not.toHaveBeenCalled();
    });

    it('should throw UnauthorizedException if current password is incorrect', async () => {
      const changePasswordDto: ChangePasswordDto = {
        currentPassword: 'wrongpassword',
        newPassword: 'newpassword123',
      };

      mockPrismaService.user.findUnique.mockResolvedValue(existingUser);
      (bcrypt.compare as jest.Mock).mockResolvedValue(false);

      await expect(service.changePassword(userId, changePasswordDto)).rejects.toThrow(UnauthorizedException);
      expect(bcrypt.compare).toHaveBeenCalledWith('wrongpassword', 'hashedPassword');
      expect(bcrypt.hash).not.toHaveBeenCalled();
      expect(prisma.user.update).not.toHaveBeenCalled();
    });

    it('should handle bcrypt comparison errors', async () => {
      const changePasswordDto: ChangePasswordDto = {
        currentPassword: 'oldpassword',
        newPassword: 'newpassword123',
      };

      mockPrismaService.user.findUnique.mockResolvedValue(existingUser);
      (bcrypt.compare as jest.Mock).mockRejectedValue(new Error('Bcrypt error'));

      await expect(service.changePassword(userId, changePasswordDto)).rejects.toThrow('Bcrypt error');
      expect(bcrypt.hash).not.toHaveBeenCalled();
      expect(prisma.user.update).not.toHaveBeenCalled();
    });

    it('should handle bcrypt hashing errors', async () => {
      const changePasswordDto: ChangePasswordDto = {
        currentPassword: 'oldpassword',
        newPassword: 'newpassword123',
      };

      mockPrismaService.user.findUnique.mockResolvedValue(existingUser);
      (bcrypt.compare as jest.Mock).mockResolvedValue(true);
      (bcrypt.hash as jest.Mock).mockRejectedValue(new Error('Hash error'));

      await expect(service.changePassword(userId, changePasswordDto)).rejects.toThrow('Hash error');
      expect(prisma.user.update).not.toHaveBeenCalled();
    });
  });

  describe('updateMarketing', () => {
    const userId = 1;
    const existingUser = {
      id: 1,
      email: 'test@example.com',
      username: 'testuser',
      support: false,
      marketing: false,
    };

    it('should update marketing preference to true successfully', async () => {
      const updateMarketingDto: UpdateMarketingDto = {
        marketing: true,
      };
      const updatedUser = {
        id: 1,
        email: 'test@example.com',
        username: 'testuser',
        profilePicture: null,
        support: false,
        marketing: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockPrismaService.user.findUnique.mockResolvedValue(existingUser);
      mockPrismaService.user.update.mockResolvedValue(updatedUser);

      const result = await service.updateMarketing(userId, updateMarketingDto);

      expect(result).toEqual(updatedUser);
      expect(prisma.user.findUnique).toHaveBeenCalledWith({
        where: { id: userId },
      });
      expect(prisma.user.update).toHaveBeenCalledWith({
        where: { id: userId },
        data: { marketing: true },
        select: {
          id: true,
          email: true,
          username: true,
          profilePicture: true,
          support: true,
          marketing: true,
          createdAt: true,
          updatedAt: true,
        },
      });
    });

    it('should update marketing preference to false successfully', async () => {
      const updateMarketingDto: UpdateMarketingDto = {
        marketing: false,
      };
      const updatedUser = {
        id: 1,
        email: 'test@example.com',
        username: 'testuser',
        profilePicture: null,
        support: false,
        marketing: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockPrismaService.user.findUnique.mockResolvedValue(existingUser);
      mockPrismaService.user.update.mockResolvedValue(updatedUser);

      const result = await service.updateMarketing(userId, updateMarketingDto);

      expect(result).toEqual(updatedUser);
      expect(prisma.user.update).toHaveBeenCalledWith({
        where: { id: userId },
        data: { marketing: false },
        select: {
          id: true,
          email: true,
          username: true,
          profilePicture: true,
          support: true,
          marketing: true,
          createdAt: true,
          updatedAt: true,
        },
      });
    });

    it('should throw NotFoundException if user does not exist', async () => {
      const updateMarketingDto: UpdateMarketingDto = {
        marketing: true,
      };

      mockPrismaService.user.findUnique.mockResolvedValue(null);

      await expect(service.updateMarketing(userId, updateMarketingDto)).rejects.toThrow(NotFoundException);
      expect(prisma.user.update).not.toHaveBeenCalled();
    });
  });

  describe('reportUser', () => {
    const reporterId = 1;
    const reportedUserId = 2;
    const reportedUser = {
      id: 2,
      email: 'reported@example.com',
      username: 'reporteduser',
    };

    it('should report a user successfully', async () => {
      const expectedResponse = { reported: true, message: 'User reported successfully' };

      mockPrismaService.user.findUnique.mockResolvedValue(reportedUser);
      mockPrismaService.userReport.findUnique.mockResolvedValue(null);
      mockPrismaService.userReport.create.mockResolvedValue({
        id: 1,
        userId: reporterId,
        reportedUserId,
        createdAt: new Date(),
      });

      const result = await service.reportUser(reportedUserId, reporterId);

      expect(result).toEqual(expectedResponse);
      expect(prisma.user.findUnique).toHaveBeenCalledWith({
        where: { id: reportedUserId },
      });
      expect(prisma.userReport.findUnique).toHaveBeenCalledWith({
        where: {
          userId_reportedUserId: {
            userId: reporterId,
            reportedUserId,
          },
        },
      });
      expect(prisma.userReport.create).toHaveBeenCalledWith({
        data: {
          userId: reporterId,
          reportedUserId,
        },
      });
    });

    it('should throw NotFoundException if reported user does not exist', async () => {
      mockPrismaService.user.findUnique.mockResolvedValue(null);

      await expect(service.reportUser(reportedUserId, reporterId)).rejects.toThrow(NotFoundException);
      expect(prisma.user.findUnique).toHaveBeenCalledWith({
        where: { id: reportedUserId },
      });
      expect(prisma.userReport.findUnique).not.toHaveBeenCalled();
      expect(prisma.userReport.create).not.toHaveBeenCalled();
    });

    it('should throw BadRequestException if user tries to report themselves', async () => {
      const selfReportUserId = 1;
      const selfUser = {
        id: 1,
        email: 'self@example.com',
        username: 'selfuser',
      };

      mockPrismaService.user.findUnique.mockResolvedValue(selfUser);

      await expect(service.reportUser(selfReportUserId, selfReportUserId)).rejects.toThrow(BadRequestException);
      expect(prisma.user.findUnique).toHaveBeenCalledWith({
        where: { id: selfReportUserId },
      });
      expect(prisma.userReport.findUnique).not.toHaveBeenCalled();
      expect(prisma.userReport.create).not.toHaveBeenCalled();
    });

    it('should throw BadRequestException if user already reported this user', async () => {
      const existingReport = {
        id: 1,
        userId: reporterId,
        reportedUserId,
        createdAt: new Date(),
      };

      mockPrismaService.user.findUnique.mockResolvedValue(reportedUser);
      mockPrismaService.userReport.findUnique.mockResolvedValue(existingReport);

      await expect(service.reportUser(reportedUserId, reporterId)).rejects.toThrow(BadRequestException);
      expect(prisma.user.findUnique).toHaveBeenCalledWith({
        where: { id: reportedUserId },
      });
      expect(prisma.userReport.findUnique).toHaveBeenCalledWith({
        where: {
          userId_reportedUserId: {
            userId: reporterId,
            reportedUserId,
          },
        },
      });
      expect(prisma.userReport.create).not.toHaveBeenCalled();
    });

    it('should handle database errors gracefully', async () => {
      mockPrismaService.user.findUnique.mockResolvedValue(reportedUser);
      mockPrismaService.userReport.findUnique.mockResolvedValue(null);
      mockPrismaService.userReport.create.mockRejectedValue(new Error('Database error'));

      await expect(service.reportUser(reportedUserId, reporterId)).rejects.toThrow('Database error');
      expect(prisma.userReport.create).toHaveBeenCalledWith({
        data: {
          userId: reporterId,
          reportedUserId,
        },
      });
    });

    it('should validate user IDs are different', async () => {
      const sameUserId = 5;
      const sameUser = {
        id: 5,
        email: 'same@example.com',
        username: 'sameuser',
      };

      mockPrismaService.user.findUnique.mockResolvedValue(sameUser);

      await expect(service.reportUser(sameUserId, sameUserId)).rejects.toThrow(BadRequestException);
      expect(prisma.user.findUnique).toHaveBeenCalledWith({
        where: { id: sameUserId },
      });
    });
  });

  describe('deleteAccount', () => {
    const userId = 1;
    const existingUser = {
      id: 1,
      email: 'test@example.com',
      username: 'testuser',
      profilePicture: null,
      support: false,
      marketing: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    beforeEach(() => {
      // Mock transaction to execute the callback immediately
      mockPrismaService.$transaction.mockImplementation(async (callback) => {
        const mockTxPrisma = {
          build: { deleteMany: jest.fn() },
          user: { delete: jest.fn() },
        };
        return await callback(mockTxPrisma);
      });
    });

    it('should delete user account successfully', async () => {
      mockPrismaService.user.findUnique.mockResolvedValue(existingUser);

      const result = await service.deleteAccount(userId);

      expect(result).toEqual({ message: 'Account deleted successfully' });
      expect(prisma.user.findUnique).toHaveBeenCalledWith({
        where: { id: userId },
      });
      expect(prisma.$transaction).toHaveBeenCalledTimes(1);

      // Verify the transaction callback was called correctly
      const transactionCallback = mockPrismaService.$transaction.mock.calls[0][0];
      const mockTxPrisma = {
        build: { deleteMany: jest.fn() },
        user: { delete: jest.fn() },
      };
      await transactionCallback(mockTxPrisma);

      expect(mockTxPrisma.build.deleteMany).toHaveBeenCalledWith({
        where: { userId },
      });
      expect(mockTxPrisma.user.delete).toHaveBeenCalledWith({
        where: { id: userId },
      });
    });

    it('should throw NotFoundException if user does not exist', async () => {
      mockPrismaService.user.findUnique.mockResolvedValue(null);

      await expect(service.deleteAccount(userId)).rejects.toThrow(NotFoundException);
      expect(prisma.user.findUnique).toHaveBeenCalledWith({
        where: { id: userId },
      });
      expect(prisma.$transaction).not.toHaveBeenCalled();
    });

    it('should handle transaction failure gracefully', async () => {
      mockPrismaService.user.findUnique.mockResolvedValue(existingUser);
      mockPrismaService.$transaction.mockRejectedValue(new Error('Transaction failed'));

      await expect(service.deleteAccount(userId)).rejects.toThrow('Transaction failed');
      expect(prisma.user.findUnique).toHaveBeenCalledWith({
        where: { id: userId },
      });
      expect(prisma.$transaction).toHaveBeenCalledTimes(1);
    });

    it('should handle build deletion failure in transaction', async () => {
      mockPrismaService.user.findUnique.mockResolvedValue(existingUser);
      mockPrismaService.$transaction.mockImplementation(async (callback) => {
        const mockTxPrisma = {
          build: { deleteMany: jest.fn().mockRejectedValue(new Error('Build deletion failed')) },
          user: { delete: jest.fn() },
        };
        return await callback(mockTxPrisma);
      });

      await expect(service.deleteAccount(userId)).rejects.toThrow('Build deletion failed');
      expect(prisma.user.findUnique).toHaveBeenCalledWith({
        where: { id: userId },
      });
      expect(prisma.$transaction).toHaveBeenCalledTimes(1);
    });

    it('should handle user deletion failure in transaction', async () => {
      mockPrismaService.user.findUnique.mockResolvedValue(existingUser);
      mockPrismaService.$transaction.mockImplementation(async (callback) => {
        const mockTxPrisma = {
          build: { deleteMany: jest.fn() },
          user: { delete: jest.fn().mockRejectedValue(new Error('User deletion failed')) },
        };
        return await callback(mockTxPrisma);
      });

      await expect(service.deleteAccount(userId)).rejects.toThrow('User deletion failed');
      expect(prisma.user.findUnique).toHaveBeenCalledWith({
        where: { id: userId },
      });
      expect(prisma.$transaction).toHaveBeenCalledTimes(1);
    });

    it('should delete builds before user to maintain referential integrity', async () => {
      mockPrismaService.user.findUnique.mockResolvedValue(existingUser);
      const deletionOrder: string[] = [];

      mockPrismaService.$transaction.mockImplementation(async (callback) => {
        const mockTxPrisma = {
          build: {
            deleteMany: jest.fn().mockImplementation(() => {
              deletionOrder.push('builds');
              return Promise.resolve();
            }),
          },
          user: {
            delete: jest.fn().mockImplementation(() => {
              deletionOrder.push('user');
              return Promise.resolve();
            }),
          },
        };
        return await callback(mockTxPrisma);
      });

      await service.deleteAccount(userId);

      expect(deletionOrder).toEqual(['builds', 'user']);
      expect(prisma.$transaction).toHaveBeenCalledTimes(1);
    });
  });
});