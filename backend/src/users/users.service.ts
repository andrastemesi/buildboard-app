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
}
