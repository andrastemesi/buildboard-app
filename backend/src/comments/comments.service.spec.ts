import { Test, TestingModule } from '@nestjs/testing';
import { CommentsService } from './comments.service';
import { PrismaService } from '../prisma/prisma.service';
import { NotFoundException, BadRequestException, ForbiddenException } from '@nestjs/common';
import { CreateCommentDto } from './dto/create-comment.dto';

describe('CommentsService', () => {
  let service: CommentsService;
  let prismaService: PrismaService;

  const mockPrismaService = {
    comment: {
      findMany: jest.fn(),
      count: jest.fn(),
      create: jest.fn(),
      findUnique: jest.fn(),
      delete: jest.fn(),
    },
    build: {
      findUnique: jest.fn(),
      update: jest.fn(),
    },
    userReport: {
      findMany: jest.fn(),
    },
    commentReport: {
      findMany: jest.fn(),
      findUnique: jest.fn(),
      create: jest.fn(),
    },
    $transaction: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CommentsService,
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
      ],
    }).compile();

    service = module.get<CommentsService>(CommentsService);
    prismaService = module.get<PrismaService>(PrismaService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('findByBuildId', () => {
    const mockComments = [
      {
        id: 1,
        content: 'Great build!',
        createdAt: new Date(),
        updatedAt: new Date(),
        user: { id: 1, username: 'testuser', profilePicture: null },
        buildId: 1,
        userId: 1,
        hide: false,
      },
      {
        id: 2,
        content: 'Nice keycaps!',
        createdAt: new Date(),
        updatedAt: new Date(),
        user: { id: 2, username: 'testuser2', profilePicture: null },
        buildId: 1,
        userId: 2,
        hide: false,
      },
    ];

    it('should return comments for a build', async () => {
      mockPrismaService.userReport.findMany.mockResolvedValue([]);
      mockPrismaService.commentReport.findMany.mockResolvedValue([]);
      mockPrismaService.comment.findMany.mockResolvedValue(mockComments);
      mockPrismaService.comment.count.mockResolvedValue(2);

      const result = await service.findByBuildId(1, 1);

      expect(result.comments).toEqual(mockComments);
      expect(result.total).toBe(2);
      expect(mockPrismaService.comment.findMany).toHaveBeenCalledWith({
        where: {
          buildId: 1,
          hide: false,
          userId: { notIn: undefined },
          id: { notIn: undefined },
        },
        include: {
          user: {
            select: {
              id: true,
              username: true,
              profilePicture: true,
            },
          },
        },
        orderBy: { createdAt: 'desc' },
        take: 500,
      });
    });

    it('should filter out comments from reported users', async () => {
      mockPrismaService.userReport.findMany.mockResolvedValue([{ reportedUserId: 2 }]);
      mockPrismaService.commentReport.findMany.mockResolvedValue([]);
      mockPrismaService.comment.findMany.mockResolvedValue([mockComments[0]]);
      mockPrismaService.comment.count.mockResolvedValue(1);

      await service.findByBuildId(1, 1);

      expect(mockPrismaService.comment.findMany).toHaveBeenCalledWith({
        where: {
          buildId: 1,
          hide: false,
          userId: { notIn: [2] },
          id: { notIn: undefined },
        },
        include: {
          user: {
            select: {
              id: true,
              username: true,
              profilePicture: true,
            },
          },
        },
        orderBy: { createdAt: 'desc' },
        take: 500,
      });
    });

    it('should filter out reported comments', async () => {
      mockPrismaService.userReport.findMany.mockResolvedValue([]);
      mockPrismaService.commentReport.findMany.mockResolvedValue([{ commentId: 2 }]);
      mockPrismaService.comment.findMany.mockResolvedValue([mockComments[0]]);
      mockPrismaService.comment.count.mockResolvedValue(1);

      await service.findByBuildId(1, 1);

      expect(mockPrismaService.comment.findMany).toHaveBeenCalledWith({
        where: {
          buildId: 1,
          hide: false,
          userId: { notIn: undefined },
          id: { notIn: [2] },
        },
        include: {
          user: {
            select: {
              id: true,
              username: true,
              profilePicture: true,
            },
          },
        },
        orderBy: { createdAt: 'desc' },
        take: 500,
      });
    });

    it('should handle pagination correctly', async () => {
      mockPrismaService.userReport.findMany.mockResolvedValue([]);
      mockPrismaService.commentReport.findMany.mockResolvedValue([]);
      mockPrismaService.comment.findMany.mockResolvedValue([mockComments[0]]);
      mockPrismaService.comment.count.mockResolvedValue(25);

      const result = await service.findByBuildId(1, 1);

      expect(result.total).toBe(1);
    });

    it('should work without userId (unauthenticated user)', async () => {
      mockPrismaService.comment.findMany.mockResolvedValue(mockComments);
      mockPrismaService.comment.count.mockResolvedValue(2);

      await service.findByBuildId(1, undefined);

      expect(mockPrismaService.userReport.findMany).not.toHaveBeenCalled();
      expect(mockPrismaService.commentReport.findMany).not.toHaveBeenCalled();
      expect(mockPrismaService.comment.findMany).toHaveBeenCalledWith({
        where: {
          buildId: 1,
          hide: false,
          userId: { notIn: undefined },
          id: { notIn: undefined },
        },
        include: {
          user: {
            select: {
              id: true,
              username: true,
              profilePicture: true,
            },
          },
        },
        orderBy: { createdAt: 'desc' },
        take: 500,
      });
    });
  });

  describe('create', () => {
    const createCommentDto: CreateCommentDto = {
      content: 'Great build!',
    };

    const mockCreatedComment = {
      id: 1,
      content: 'Great build!',
      createdAt: new Date(),
      updatedAt: new Date(),
      user: { id: 1, username: 'testuser', profilePicture: null },
      buildId: 1,
      userId: 1,
      hide: false,
    };

    it('should create a comment successfully', async () => {
      mockPrismaService.build.findUnique.mockResolvedValue({ id: 1 });
      mockPrismaService.$transaction.mockResolvedValue([mockCreatedComment, {}]);

      const result = await service.create(1, 1, createCommentDto);

      expect(result).toEqual(mockCreatedComment);
      expect(mockPrismaService.build.findUnique).toHaveBeenCalledWith({
        where: { id: 1 },
      });
      expect(mockPrismaService.$transaction).toHaveBeenCalledTimes(1);
      expect(mockPrismaService.$transaction).toHaveBeenCalledWith(expect.any(Array));
    });

    it('should throw NotFoundException when build does not exist', async () => {
      mockPrismaService.build.findUnique.mockResolvedValue(null);

      await expect(service.create(999, 1, createCommentDto)).rejects.toThrow(
        NotFoundException,
      );
      expect(mockPrismaService.comment.create).not.toHaveBeenCalled();
    });

    it('should trim comment content', async () => {
      const trimmedDto = { content: '  Great build!  ' };
      mockPrismaService.build.findUnique.mockResolvedValue({ id: 1 });
      mockPrismaService.comment.create.mockResolvedValue(mockCreatedComment);

      await service.create(1, 1, trimmedDto);

      expect(mockPrismaService.comment.create).toHaveBeenCalledWith({
        data: {
          content: 'Great build!',
          userId: 1,
          buildId: 1,
        },
        include: {
          user: {
            select: {
              id: true,
              username: true,
              profilePicture: true,
            },
          },
        },
      });
    });
  });

  describe('remove', () => {
    const mockComment = {
      id: 1,
      content: 'Great build!',
      userId: 1,
      buildId: 1,
    };

    it('should delete own comment successfully', async () => {
      mockPrismaService.comment.findUnique.mockResolvedValue(mockComment);
      mockPrismaService.$transaction.mockResolvedValue([mockComment, {}]);

      const result = await service.remove(1, 1);

      expect(result.message).toBe('Comment deleted successfully');
      expect(mockPrismaService.$transaction).toHaveBeenCalledTimes(1);
      expect(mockPrismaService.$transaction).toHaveBeenCalledWith(expect.any(Array));
    });

    it('should throw NotFoundException when comment does not exist', async () => {
      mockPrismaService.comment.findUnique.mockResolvedValue(null);

      await expect(service.remove(999, 1)).rejects.toThrow(NotFoundException);
      expect(mockPrismaService.comment.delete).not.toHaveBeenCalled();
    });

    it('should throw ForbiddenException when trying to delete others comment', async () => {
      const otherUserComment = { ...mockComment, userId: 2 };
      mockPrismaService.comment.findUnique.mockResolvedValue(otherUserComment);

      await expect(service.remove(1, 1)).rejects.toThrow(ForbiddenException);
      expect(mockPrismaService.comment.delete).not.toHaveBeenCalled();
    });
  });

  describe('reportComment', () => {
    const mockComment = {
      id: 1,
      content: 'Great build!',
      userId: 2,
      buildId: 1,
    };

    it('should report comment successfully', async () => {
      mockPrismaService.comment.findUnique.mockResolvedValue(mockComment);
      mockPrismaService.commentReport.findUnique.mockResolvedValue(null);
      mockPrismaService.commentReport.create.mockResolvedValue({
        id: 1,
        userId: 1,
        commentId: 1,
      });

      const result = await service.reportComment(1, 1);

      expect(result.message).toBe('Comment reported successfully');
      expect(mockPrismaService.commentReport.create).toHaveBeenCalledWith({
        data: {
          userId: 1,
          commentId: 1,
        },
      });
    });

    it('should throw NotFoundException when comment does not exist', async () => {
      mockPrismaService.comment.findUnique.mockResolvedValue(null);

      await expect(service.reportComment(999, 1)).rejects.toThrow(
        NotFoundException,
      );
      expect(mockPrismaService.commentReport.create).not.toHaveBeenCalled();
    });

    it('should throw BadRequestException when trying to report own comment', async () => {
      const ownComment = { ...mockComment, userId: 1 };
      mockPrismaService.comment.findUnique.mockResolvedValue(ownComment);

      await expect(service.reportComment(1, 1)).rejects.toThrow(
        BadRequestException,
      );
      expect(mockPrismaService.commentReport.create).not.toHaveBeenCalled();
    });

    it('should throw BadRequestException when comment already reported', async () => {
      mockPrismaService.comment.findUnique.mockResolvedValue(mockComment);
      mockPrismaService.commentReport.findUnique.mockResolvedValue({
        id: 1,
        userId: 1,
        commentId: 1,
      });

      await expect(service.reportComment(1, 1)).rejects.toThrow(
        BadRequestException,
      );
      expect(mockPrismaService.commentReport.create).not.toHaveBeenCalled();
    });
  });

  describe('getCommentCount', () => {
    it('should return comment count for build', async () => {
      mockPrismaService.userReport.findMany.mockResolvedValue([]);
      mockPrismaService.commentReport.findMany.mockResolvedValue([]);
      mockPrismaService.comment.count.mockResolvedValue(5);

      const result = await service.getCommentCount(1, 1);

      expect(result).toBe(5);
      expect(mockPrismaService.comment.count).toHaveBeenCalledWith({
        where: {
          buildId: 1,
          hide: false,
          userId: { notIn: undefined },
          id: { notIn: undefined },
        },
      });
    });

    it('should filter reported users and comments in count', async () => {
      mockPrismaService.userReport.findMany.mockResolvedValue([{ reportedUserId: 2 }]);
      mockPrismaService.commentReport.findMany.mockResolvedValue([{ commentId: 3 }]);
      mockPrismaService.comment.count.mockResolvedValue(3);

      const result = await service.getCommentCount(1, 1);

      expect(result).toBe(3);
      expect(mockPrismaService.comment.count).toHaveBeenCalledWith({
        where: {
          buildId: 1,
          hide: false,
          userId: { notIn: [2] },
          id: { notIn: [3] },
        },
      });
    });
  });
});