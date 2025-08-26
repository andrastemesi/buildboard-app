import { Injectable, NotFoundException, ConflictException, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { ChangePasswordDto } from './dto/change-password.dto';
import { UpdateMarketingDto } from './dto/update-marketing.dto';
import { UsernameGeneratorService } from '../utils/username-generator.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly usernameGenerator: UsernameGeneratorService,
  ) {}

  async getProfile(userId: number) {
    const user = await this.prisma.user.findUnique({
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

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }

  async updateProfile(userId: number, updateProfileDto: UpdateProfileDto) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    // Check if username is being changed and if it's available
    if (updateProfileDto.username && updateProfileDto.username !== user.username) {
      const isAvailable = await this.usernameGenerator.isUsernameAvailable(updateProfileDto.username);
      if (!isAvailable) {
        throw new ConflictException('Username is not available');
      }
    }

    const updatedUser = await this.prisma.user.update({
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

    return updatedUser;
  }

  async changePassword(userId: number, changePasswordDto: ChangePasswordDto) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const isCurrentPasswordValid = await bcrypt.compare(
      changePasswordDto.currentPassword,
      user.password,
    );

    if (!isCurrentPasswordValid) {
      throw new UnauthorizedException('Current password is incorrect');
    }

    const hashedNewPassword = await bcrypt.hash(changePasswordDto.newPassword, 10);

    await this.prisma.user.update({
      where: { id: userId },
      data: {
        password: hashedNewPassword,
      },
    });

    return { message: 'Password changed successfully' };
  }

  async updateMarketing(userId: number, updateMarketingDto: UpdateMarketingDto) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const updatedUser = await this.prisma.user.update({
      where: { id: userId },
      data: { marketing: updateMarketingDto.marketing },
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

    return updatedUser;
  }

  async getUserBuilds(targetUserId: number, requesterId: number) {
    // Check if target user exists and is not hidden
    const targetUser = await this.prisma.user.findUnique({
      where: { id: targetUserId, hide: false },
      select: {
        id: true,
        username: true,
        profilePicture: true,
        createdAt: true,
        support: true,
        _count: {
          select: {
            builds: true,
          },
        },
      },
    });

    if (!targetUser) {
      throw new NotFoundException('User not found');
    }

    // Check if requester has reported the target user
    const userReport = await this.prisma.userReport.findUnique({
      where: {
        userId_reportedUserId: {
          userId: requesterId,
          reportedUserId: targetUserId,
        },
      },
    });

    if (userReport) {
      throw new NotFoundException('User not found');
    }

    // Build where clause for builds
    let whereClause: any = {
      userId: targetUserId,
      hide: false, // Always filter out hidden builds
    };

    // Filter out builds reported by requester
    whereClause.reports = {
      none: {
        userId: requesterId,
      },
    };

    // Get user's builds
    const builds = await this.prisma.build.findMany({
      where: whereClause,
      orderBy: { createdAt: 'desc' },
      include: {
        case: {
          select: {
            id: true,
            brand: true,
            name: true,
          },
        },
        pcb: {
          select: {
            id: true,
            brand: true,
            name: true,
          },
        },
        plate: {
          select: {
            id: true,
            brand: true,
            name: true,
          },
        },
        switches: {
          select: {
            id: true,
            brand: true,
            name: true,
          },
        },
        keycaps: {
          select: {
            id: true,
            brand: true,
            name: true,
          },
        },
        stabilizers: {
          select: {
            id: true,
            brand: true,
            name: true,
          },
        },
        // Include votes to check if requester already voted
        votes: {
          where: {
            userId: requesterId,
          },
          select: {
            id: true,
          },
        },
      },
    });

    // Calculate user metadata
    const daysSinceJoin = Math.floor((Date.now() - new Date(targetUser.createdAt).getTime()) / (1000 * 60 * 60 * 24));
    
    let joinTier = 'recently';
    if (daysSinceJoin >= 1000) joinTier = '1000+';
    else if (daysSinceJoin >= 500) joinTier = '500+';
    else if (daysSinceJoin >= 200) joinTier = '200+';
    else if (daysSinceJoin >= 100) joinTier = '100+';
    else if (daysSinceJoin >= 50) joinTier = '50+';
    else if (daysSinceJoin >= 10) joinTier = '10+';
    else if (daysSinceJoin >= 3) joinTier = '3+';

    const isFirstUser = new Date(targetUser.createdAt) < new Date('2025-09-30');

    // Calculate total upvotes from all user's builds (including hidden ones)
    const totalUpvotesResult = await this.prisma.build.aggregate({
      where: {
        userId: targetUserId,
      },
      _sum: {
        voteCount: true,
      },
    });

    const totalUpvotes = totalUpvotesResult._sum.voteCount || 0;

    // Process builds to add vote status
    const processedBuilds = builds.map(build => ({
      ...build,
      isVotedByUser: build.votes && build.votes.length > 0,
      votes: undefined,
    }));

    return {
      user: {
        ...targetUser,
        buildCount: targetUser._count.builds,
        totalUpvotes,
        joinTier,
        isFirstUser,
        createdAt: undefined,
        _count: undefined,
      },
      builds: processedBuilds,
    };
  }

  async reportUser(reportedUserId: number, reporterId: number) {
    // Check if reported user exists
    const reportedUser = await this.prisma.user.findUnique({
      where: { id: reportedUserId },
    });

    if (!reportedUser) {
      throw new NotFoundException('User not found');
    }

    // Prevent users from reporting themselves
    if (reportedUserId === reporterId) {
      throw new BadRequestException('You cannot report yourself');
    }

    // Check if user already reported this user
    const existingReport = await this.prisma.userReport.findUnique({
      where: {
        userId_reportedUserId: {
          userId: reporterId,
          reportedUserId,
        },
      },
    });

    if (existingReport) {
      // User already reported this user
      throw new BadRequestException('You have already reported this user');
    }

    // Add the report
    await this.prisma.userReport.create({
      data: {
        userId: reporterId,
        reportedUserId,
      },
    });
    return { reported: true, message: 'User reported successfully' };
  }

  async deleteAccount(userId: number) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    // Use transaction to ensure atomicity
    await this.prisma.$transaction(async (prisma) => {
      // Delete user's builds first (they don't have explicit cascading)
      await prisma.build.deleteMany({
        where: { userId },
      });

      // Delete the user account (cascading deletes will handle votes, reports, comments, etc.)
      await prisma.user.delete({
        where: { id: userId },
      });
    });

    return { message: 'Account deleted successfully' };
  }
}
