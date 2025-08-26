import { Controller, Get, Request, UseGuards, Patch, Body, Post, Param, BadRequestException, Delete } from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { ChangePasswordDto } from './dto/change-password.dto';
import { UpdateMarketingDto } from './dto/update-marketing.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @UseGuards(JwtAuthGuard)
  @Get('me')
  getProfile(@Request() req) {
    return this.usersService.getProfile(req.user.userId);
  }

  @UseGuards(JwtAuthGuard)
  @Patch('me')
  updateProfile(@Request() req, @Body() updateProfileDto: UpdateProfileDto) {
    return this.usersService.updateProfile(req.user.userId, updateProfileDto);
  }

  @UseGuards(JwtAuthGuard)
  @Patch('me/password')
  changePassword(@Request() req, @Body() changePasswordDto: ChangePasswordDto) {
    return this.usersService.changePassword(req.user.userId, changePasswordDto);
  }

  @UseGuards(JwtAuthGuard)
  @Patch('me/marketing')
  updateMarketing(@Request() req, @Body() updateMarketingDto: UpdateMarketingDto) {
    return this.usersService.updateMarketing(req.user.userId, updateMarketingDto);
  }

  @UseGuards(JwtAuthGuard)
  @Get(':id/builds')
  async getUserBuilds(@Param('id') id: string, @Request() req) {
    const requesterId = req.user.userId;
    const targetUserId = parseInt(id);
    
    if (isNaN(targetUserId)) {
      throw new BadRequestException('Invalid user ID format');
    }
    
    return this.usersService.getUserBuilds(targetUserId, requesterId);
  }

  @UseGuards(JwtAuthGuard)
  @Post(':id/report')
  async reportUser(@Param('id') id: string, @Request() req) {
    const reporterId = req.user.userId;
    const reportedUserId = parseInt(id);
    
    if (isNaN(reportedUserId)) {
      throw new BadRequestException('Invalid user ID format');
    }
    
    return this.usersService.reportUser(reportedUserId, reporterId);
  }

  @UseGuards(JwtAuthGuard)
  @Delete('me')
  async deleteAccount(@Request() req) {
    return this.usersService.deleteAccount(req.user.userId);
  }
}
