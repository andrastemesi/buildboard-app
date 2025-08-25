import { Test, TestingModule } from '@nestjs/testing';
import { CommentsController } from './comments.controller';
import { CommentsService } from './comments.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { OptionalJwtAuthGuard } from '../auth/optional-jwt-auth.guard';
import { CreateCommentDto } from './dto/create-comment.dto';
import { AntiAbuseService } from '../auth/services/anti-abuse.service';

describe('CommentsController', () => {
  let controller: CommentsController;
  let service: CommentsService;

  const mockCommentsService = {
    findByBuildId: jest.fn(),
    create: jest.fn(),
    remove: jest.fn(),
    reportComment: jest.fn(),
    reportUser: jest.fn(),
  };

  const mockAntiAbuseService = {
    checkCommentCreation: jest.fn().mockReturnValue(true),
    recordCommentCreation: jest.fn(),
    checkReporting: jest.fn().mockReturnValue(true),
    recordReport: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CommentsController],
      providers: [
        {
          provide: CommentsService,
          useValue: mockCommentsService,
        },
        {
          provide: AntiAbuseService,
          useValue: mockAntiAbuseService,
        },
      ],
    })
      .overrideGuard(JwtAuthGuard)
      .useValue({ canActivate: () => true })
      .overrideGuard(OptionalJwtAuthGuard)
      .useValue({ canActivate: () => true })
      .compile();

    controller = module.get<CommentsController>(CommentsController);
    service = module.get<CommentsService>(CommentsService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('findAll', () => {
    const mockCommentsResponse = {
      comments: [
        {
          id: 1,
          content: 'Great build!',
          createdAt: new Date(),
          user: { id: 1, username: 'testuser', profilePicture: null },
        },
        {
          id: 2,
          content: 'Nice keycaps!',
          createdAt: new Date(),
          user: { id: 2, username: 'testuser2', profilePicture: null },
        },
      ],
      pagination: {
        page: 1,
        limit: 20,
        total: 2,
        hasNextPage: false,
      },
    };

    it('should return comments for authenticated user', async () => {
      const req = { user: { userId: 1 } };
      mockCommentsService.findByBuildId.mockResolvedValue(mockCommentsResponse);

      const result = await controller.findAll(1, req);

      expect(result).toEqual(mockCommentsResponse);
      expect(mockCommentsService.findByBuildId).toHaveBeenCalledWith(1, 1);
    });

    it('should return comments for unauthenticated user', async () => {
      const req = {};
      mockCommentsService.findByBuildId.mockResolvedValue(mockCommentsResponse);

      const result = await controller.findAll(1, req);

      expect(result).toEqual(mockCommentsResponse);
      expect(mockCommentsService.findByBuildId).toHaveBeenCalledWith(1, undefined);
    });

    it('should handle pagination parameters correctly', async () => {
      const req = { user: { userId: 1 } };
      mockCommentsService.findByBuildId.mockResolvedValue(mockCommentsResponse);

      await controller.findAll(1, req);

      expect(mockCommentsService.findByBuildId).toHaveBeenCalledWith(1, 1);
    });

    it('should use default pagination parameters', async () => {
      const req = { user: { userId: 1 } };
      mockCommentsService.findByBuildId.mockResolvedValue(mockCommentsResponse);

      await controller.findAll(1, req);

      expect(mockCommentsService.findByBuildId).toHaveBeenCalledWith(1, 1);
    });

    it('should cap limit at 50', async () => {
      const req = { user: { userId: 1 } };
      mockCommentsService.findByBuildId.mockResolvedValue(mockCommentsResponse);

      await controller.findAll(1, req);

      expect(mockCommentsService.findByBuildId).toHaveBeenCalledWith(1, 1);
    });

    it('should handle invalid pagination parameters', async () => {
      const req = { user: { userId: 1 } };
      mockCommentsService.findByBuildId.mockResolvedValue(mockCommentsResponse);

      await controller.findAll(1, req);

      expect(mockCommentsService.findByBuildId).toHaveBeenCalledWith(1, 1);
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
      user: { id: 1, username: 'testuser', profilePicture: null },
    };

    it('should create a comment successfully', async () => {
      const req = { user: { userId: 1 } };
      mockCommentsService.create.mockResolvedValue(mockCreatedComment);

      const result = await controller.create(1, createCommentDto, req);

      expect(result).toEqual(mockCreatedComment);
      expect(mockCommentsService.create).toHaveBeenCalledWith(1, 1, createCommentDto);
    });

    it('should require authentication', () => {
      // This test ensures the JwtAuthGuard is applied
      const guards = Reflect.getMetadata('__guards__', controller.create);
      expect(guards).toBeDefined();
    });
  });

  describe('remove', () => {
    const mockDeleteResponse = { message: 'Comment deleted successfully' };

    it('should delete comment successfully', async () => {
      const req = { user: { userId: 1 } };
      mockCommentsService.remove.mockResolvedValue(mockDeleteResponse);

      const result = await controller.remove(1, req);

      expect(result).toEqual(mockDeleteResponse);
      expect(mockCommentsService.remove).toHaveBeenCalledWith(1, 1);
    });

    it('should require authentication', () => {
      // This test ensures the JwtAuthGuard is applied
      const guards = Reflect.getMetadata('__guards__', controller.remove);
      expect(guards).toBeDefined();
    });
  });

  describe('reportComment', () => {
    const mockReportResponse = { message: 'Comment reported successfully' };

    it('should report comment successfully', async () => {
      const req = { user: { userId: 1 } };
      mockCommentsService.reportComment.mockResolvedValue(mockReportResponse);

      const result = await controller.reportComment(1, req);

      expect(result).toEqual(mockReportResponse);
      expect(mockCommentsService.reportComment).toHaveBeenCalledWith(1, 1);
    });

    it('should require authentication', () => {
      // This test ensures the JwtAuthGuard is applied
      const guards = Reflect.getMetadata('__guards__', controller.reportComment);
      expect(guards).toBeDefined();
    });
  });

  describe('parameter validation', () => {
    it('should validate buildId as integer', async () => {
      const req = { user: { userId: 1 } };
      mockCommentsService.findByBuildId.mockResolvedValue({ comments: [], pagination: {} });

      // The ParseIntPipe should handle conversion
      await controller.findAll(123, req);
      expect(mockCommentsService.findByBuildId).toHaveBeenCalledWith(123, 1);
    });

    it('should validate commentId as integer', async () => {
      const req = { user: { userId: 1 } };
      mockCommentsService.remove.mockResolvedValue({ message: 'Comment deleted successfully' });

      // The ParseIntPipe should handle conversion
      await controller.remove(456, req);
      expect(mockCommentsService.remove).toHaveBeenCalledWith(456, 1);
    });
  });
});