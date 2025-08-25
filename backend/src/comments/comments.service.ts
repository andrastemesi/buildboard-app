import { Injectable, NotFoundException, BadRequestException, ForbiddenException } from '@nestjs/common';
import { CreateCommentDto } from './dto/create-comment.dto';
import { PrismaService } from '../prisma/prisma.service';

// Basic profanity filter - simple word list for MVP
const PROFANITY_WORDS = [
  'fuck', 'shit', 'damn', 'bitch', 'asshole', 'bastard', 'crap', 'piss',
  'cock', 'dick', 'pussy', 'whore', 'slut', 'fag', 'nigger', 'retard',
  'stupid', 'idiot', 'moron', 'dumb', 'loser', 'suck', 'sucks', 'faggot', 'fucking', 'jew'
];

const containsProfanity = (text: string): boolean => {
  const lowercaseText = text.toLowerCase();
  return PROFANITY_WORDS.some(word => {
    // Check for whole word matches with word boundaries
    const regex = new RegExp(`\\b${word}\\b`, 'i');
    return regex.test(lowercaseText);
  });
};

@Injectable()
export class CommentsService {
  constructor(private readonly prisma: PrismaService) {}

    async findByBuildId(buildId: number, userId?: number) {
      // Get list of reported users to filter out their comments
      let reportedUserIds: number[] = [];
      if (userId) {
        const userReports = await this.prisma.userReport.findMany({
          where: { userId },
          select: { reportedUserId: true }
        });
        reportedUserIds = userReports.map(report => report.reportedUserId);
      }

      // Get list of reported comments by this user to filter them out
      let reportedCommentIds: number[] = [];
      if (userId) {
        const commentReports = await this.prisma.commentReport.findMany({
          where: { userId },
          select: { commentId: true }
        });
        reportedCommentIds = commentReports.map(report => report.commentId);
      }

      const comments = await this.prisma.comment.findMany({
        where: {
          buildId,
          hide: false, // Don't show hidden comments to regular users
          userId: {
            notIn: reportedUserIds.length > 0 ? reportedUserIds : undefined
          },
          id: {
            notIn: reportedCommentIds.length > 0 ? reportedCommentIds : undefined
          }
        },
        include: {
          user: {
            select: {
              id: true,
              username: true,
              profilePicture: true
            }
          }
        },
        orderBy: {
          createdAt: 'desc'
        },
        take: 500 // Cap at 500 comments for MVP
      });

      return {
        comments,
        total: comments.length
      };
    }

    async create(buildId: number, userId: number, createCommentDto: CreateCommentDto) {
      // Check if build exists
      const build = await this.prisma.build.findUnique({
        where: { id: buildId }
      });

      if (!build) {
        throw new NotFoundException('Build not found');
      }

      // Check for profanity
      const trimmedContent = createCommentDto.content.trim();
      if (containsProfanity(trimmedContent)) {
        throw new BadRequestException('Please be nice');
      }

      // Create the comment and increment build commentCount in a transaction
      const [comment] = await this.prisma.$transaction([
        this.prisma.comment.create({
          data: {
            content: createCommentDto.content.trim(),
            userId,
            buildId
          },
          include: {
            user: {
              select: {
                id: true,
                username: true,
                profilePicture: true
              }
            }
          }
        }),
        this.prisma.build.update({
          where: { id: buildId },
          data: {
            commentCount: {
              increment: 1
            }
          }
        })
      ]);

      return comment;
    }

    async remove(commentId: number, userId: number) {
      const comment = await this.prisma.comment.findUnique({
        where: { id: commentId }
      });

      if (!comment) {
        throw new NotFoundException('Comment not found');
      }

      // Only allow the comment author to delete their own comment
      if (comment.userId !== userId) {
        throw new ForbiddenException('You can only delete your own comments');
      }

      // Delete comment and decrement build commentCount in a transaction
      await this.prisma.$transaction([
        this.prisma.comment.delete({
          where: { id: commentId }
        }),
        this.prisma.build.update({
          where: { id: comment.buildId },
          data: {
            commentCount: {
              decrement: 1
            }
          }
        })
      ]);

      return { message: 'Comment deleted successfully' };
    }

    async reportComment(commentId: number, userId: number) {
      // Check if comment exists
      const comment = await this.prisma.comment.findUnique({
        where: { id: commentId }
      });

      if (!comment) {
        throw new NotFoundException('Comment not found');
      }

      // Check if user is trying to report their own comment
      if (comment.userId === userId) {
        throw new BadRequestException('You cannot report your own comment');
      }

      // Check if user has already reported this comment
      const existingReport = await this.prisma.commentReport.findUnique({
        where: {
          userId_commentId: {
            userId,
            commentId
          }
        }
      });

      if (existingReport) {
        throw new BadRequestException('You have already reported this comment');
      }

      // Create the report
      await this.prisma.commentReport.create({
        data: {
          userId,
          commentId
        }
      });

      return { message: 'Comment reported successfully' };
    }

    async reportUser(reportedUserId: number, userId: number) {
      // Check if user exists
      const reportedUser = await this.prisma.user.findUnique({
        where: { id: reportedUserId }
      });

      if (!reportedUser) {
        throw new NotFoundException('User not found');
      }

      // Check if user is trying to report themselves
      if (reportedUserId === userId) {
        throw new BadRequestException('You cannot report yourself');
      }

      // Check if user has already reported this user
      const existingReport = await this.prisma.userReport.findUnique({
        where: {
          userId_reportedUserId: {
            userId,
            reportedUserId
          }
        }
      });

      if (existingReport) {
        throw new BadRequestException('You have already reported this user');
      }

      // Create the report
      await this.prisma.userReport.create({
        data: {
          userId,
          reportedUserId
        }
      });

      return { message: 'User reported successfully' };
    }

    async getCommentCount(buildId: number, userId?: number): Promise<number> {
      // Get list of reported users to filter out their comments
      let reportedUserIds: number[] = [];
      if (userId) {
        const userReports = await this.prisma.userReport.findMany({
          where: { userId },
          select: { reportedUserId: true }
        });
        reportedUserIds = userReports.map(report => report.reportedUserId);
      }

      // Get list of reported comments by this user to filter them out
      let reportedCommentIds: number[] = [];
      if (userId) {
        const commentReports = await this.prisma.commentReport.findMany({
          where: { userId },
          select: { commentId: true }
        });
        reportedCommentIds = commentReports.map(report => report.commentId);
      }

      return this.prisma.comment.count({
        where: {
          buildId,
          hide: false,
          userId: {
            notIn: reportedUserIds.length > 0 ? reportedUserIds : undefined
          },
          id: {
            notIn: reportedCommentIds.length > 0 ? reportedCommentIds : undefined
          }
        }
      });
    }
  }