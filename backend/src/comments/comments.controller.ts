import { Controller, Get, Post, Delete, Param, Body, UseGuards, Request, Query, ParseIntPipe, HttpException, HttpStatus } from '@nestjs/common';
import { Throttle, SkipThrottle } from '@nestjs/throttler';
import { CommentsService } from './comments.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { OptionalJwtAuthGuard } from '../auth/optional-jwt-auth.guard';
import { AntiAbuseService } from '../auth/services/anti-abuse.service';

@Controller('builds/:buildId/comments')
export class CommentsController {
  constructor(
    private readonly commentsService: CommentsService,
    private readonly antiAbuseService: AntiAbuseService,
  ) {}

  @UseGuards(OptionalJwtAuthGuard)
  @Get()
  @SkipThrottle()
  @Throttle({ 
    short: { limit: 30, ttl: 1000 },   // 30 requests per second
    medium: { limit: 100, ttl: 10000 }, // 100 requests per 10 seconds
    long: { limit: 200, ttl: 60000 }    // 200 requests per minute
  })
  async findAll(
    @Param('buildId', ParseIntPipe) buildId: number,
    @Request() req
  ) {
    const userId = req.user?.userId;
    
    return this.commentsService.findByBuildId(buildId, userId);
  }

  @UseGuards(JwtAuthGuard)
  @Post()
  @SkipThrottle()
  @Throttle({ 
    short: { limit: 5, ttl: 1000 },    // 5 comments per second
    medium: { limit: 20, ttl: 10000 }, // 20 comments per 10 seconds
    long: { limit: 60, ttl: 60000 }    // 60 comments per minute
  })
  async create(
    @Param('buildId', ParseIntPipe) buildId: number,
    @Body() createCommentDto: CreateCommentDto,
    @Request() req
  ) {
    const userId = req.user.userId;
    
    // Check rate limiting: 10/min OR 100/2hrs OR 500/day → 12h ban
    if (!this.antiAbuseService.checkCommentCreation(userId, req)) {
      throw new HttpException(
        'Comment rate limit exceeded. You have been temporarily banned for 12 hours.',
        HttpStatus.TOO_MANY_REQUESTS
      );
    }
    
    const result = await this.commentsService.create(buildId, userId, createCommentDto);
    
    // Record successful comment creation for abuse detection
    this.antiAbuseService.recordCommentCreation(userId, req, createCommentDto.content);
    
    return result;
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':commentId')
  @SkipThrottle()
  @Throttle({ 
    short: { limit: 10, ttl: 1000 },   // 10 deletions per second
    medium: { limit: 50, ttl: 10000 }, // 50 deletions per 10 seconds
    long: { limit: 200, ttl: 60000 }   // 200 deletions per minute
  })
  async remove(
    @Param('commentId', ParseIntPipe) commentId: number,
    @Request() req
  ) {
    const userId = req.user.userId;
    return this.commentsService.remove(commentId, userId);
  }

  @UseGuards(JwtAuthGuard)
  @Post(':commentId/report')
  @SkipThrottle()
  @Throttle({ 
    short: { limit: 3, ttl: 1000 },    // 3 reports per second
    medium: { limit: 10, ttl: 10000 }, // 10 reports per 10 seconds
    long: { limit: 30, ttl: 60000 }    // 30 reports per minute
  })
  async reportComment(
    @Param('commentId', ParseIntPipe) commentId: number,
    @Request() req
  ) {
    const userId = req.user.userId;
    
    // Check rate limiting: 15/min OR 100/hour → 12h ban
    if (!this.antiAbuseService.checkReporting(userId, req)) {
      throw new HttpException(
        'Reporting rate limit exceeded. You have been temporarily banned for 12 hours.',
        HttpStatus.TOO_MANY_REQUESTS
      );
    }
    
    const result = await this.commentsService.reportComment(commentId, userId);
    
    // Record successful report for abuse detection
    this.antiAbuseService.recordReport(userId, req, 'comment', commentId);
    
    return result;
  }

  @UseGuards(JwtAuthGuard)
  @Post('report-user/:reportedUserId')
  @SkipThrottle()
  @Throttle({ 
    short: { limit: 2, ttl: 1000 },    // 2 user reports per second
    medium: { limit: 8, ttl: 10000 },  // 8 user reports per 10 seconds
    long: { limit: 20, ttl: 60000 }    // 20 user reports per minute
  })
  async reportUser(
    @Param('reportedUserId', ParseIntPipe) reportedUserId: number,
    @Request() req
  ) {
    const userId = req.user.userId;
    
    // Check rate limiting: 15/min OR 100/hour → 12h ban
    if (!this.antiAbuseService.checkReporting(userId, req)) {
      throw new HttpException(
        'Reporting rate limit exceeded. You have been temporarily banned for 12 hours.',
        HttpStatus.TOO_MANY_REQUESTS
      );
    }
    
    const result = await this.commentsService.reportUser(reportedUserId, userId);
    
    // Record successful report for abuse detection
    this.antiAbuseService.recordReport(userId, req, 'user', reportedUserId);
    
    return result;
  }
}