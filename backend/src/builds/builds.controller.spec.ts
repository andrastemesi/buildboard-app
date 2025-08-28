import { Test, TestingModule } from '@nestjs/testing';
import { BuildsController } from './builds.controller';
import { BuildsService } from './builds.service';
import { CreateBuildDto } from './dto/create-build.dto';
import { UpdateBuildDto } from './dto/update-build.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { OptionalJwtAuthGuard } from '../auth/optional-jwt-auth.guard';
import { CanActivate } from '@nestjs/common';
import { NotFoundException } from '@nestjs/common';
import { ORGANIZED_TAGS } from '../shared/constants/build-tags';

const mockBuildsService = {
  create: jest.fn(),
  findAll: jest.fn(),
  findAllPublic: jest.fn(),
  findOne: jest.fn(),
  update: jest.fn(),
  remove: jest.fn(),
  toggleVote: jest.fn(),
  reportBuild: jest.fn(),
  getSuggestedTags: jest.fn(),
};

const mockJwtAuthGuard = {
  canActivate: jest.fn(() => true),
};

const mockOptionalJwtAuthGuard = {
  canActivate: jest.fn(() => true),
};

describe('BuildsController', () => {
  let controller: BuildsController;
  let service: BuildsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [BuildsController],
      providers: [
        {
          provide: BuildsService,
          useValue: mockBuildsService,
        },
      ],
    })
      .overrideGuard(JwtAuthGuard)
      .useValue(mockJwtAuthGuard)
      .overrideGuard(OptionalJwtAuthGuard)
      .useValue(mockOptionalJwtAuthGuard)
      .compile();

    controller = module.get<BuildsController>(BuildsController);
    service = module.get<BuildsService>(BuildsService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('getTags', () => {
    it('should return organized tags, categories, and all tags', () => {
      const result = controller.getTags();
      
      expect(result).toEqual({
        organizedTags: ORGANIZED_TAGS,
        categories: Object.keys(ORGANIZED_TAGS),
        allTags: Object.values(ORGANIZED_TAGS).flat()
      });
    });

    it('should include all expected categories', () => {
      const result = controller.getTags();
      
      expect(result.categories).toContain('Standard Sizes');
      expect(result.categories).toContain('Keycap Profile');
      expect(result.categories).toContain('Switch Type');
      expect(result.categories).toContain('Build Context & Meta Tags');
    });

    it('should include tags in the all tags array', () => {
      const result = controller.getTags();
      
      expect(result.allTags).toContain('60%');
      expect(result.allTags).toContain('Linear');
      expect(result.allTags).toContain('Cherry Profile');
      expect(result.allTags).toContain('First Build');
    });
  });

  describe('create', () => {
    it('should create a build', async () => {
      const createBuildDto: CreateBuildDto = { name: 'Test Build', description: 'Test Description' };
      const req = { user: { userId: 1 } };
      const result = { id: 1, userId: 1, ...createBuildDto };
      
      mockBuildsService.create.mockResolvedValue(result);

      expect(await controller.create(createBuildDto, req)).toBe(result);
      expect(service.create).toHaveBeenCalledWith(createBuildDto, req.user.userId);
    });
  });

  describe('findAll', () => {
    it('should return an array of builds for a user', async () => {
      const req = { user: { userId: 1 } };
      const result = [{ id: 1, name: 'Test Build', description: 'Test Description', userId: 1 }];
      mockBuildsService.findAll.mockResolvedValue(result);

      expect(await controller.findAll(req)).toBe(result);
      expect(service.findAll).toHaveBeenCalledWith(req.user.userId);
    });
  });

  describe('findOne', () => {
    it('should return a single build', async () => {
      const req = { user: { userId: 1 } };
      const result = { id: 1, name: 'Test Build', description: 'Test Description', userId: 1 };
      mockBuildsService.findOne.mockResolvedValue(result);

      expect(await controller.findOne('1', req)).toBe(result);
      expect(service.findOne).toHaveBeenCalledWith(1, req.user.userId);
    });

    it('should throw a NotFoundException if build is not found', async () => {
        const req = { user: { userId: 1 } };
        mockBuildsService.findOne.mockResolvedValue(null);
  
        await expect(controller.findOne('1', req)).rejects.toThrow(NotFoundException);
        expect(service.findOne).toHaveBeenCalledWith(1, req.user.userId);
    });
  });

  describe('update', () => {
    it('should update a build', async () => {
      const req = { user: { userId: 1 } };
      const updateBuildDto: UpdateBuildDto = { name: 'Updated Build' };
      const result = { id: 1, name: 'Updated Build', description: 'Test Description', userId: 1 };
      mockBuildsService.update.mockResolvedValue(result);

      expect(await controller.update('1', updateBuildDto, req)).toBe(result);
      expect(service.update).toHaveBeenCalledWith(1, req.user.userId, updateBuildDto);
    });

     it('should throw NotFoundException if build to update is not found', async () => {
      const req = { user: { userId: 1 } };
      const updateBuildDto: UpdateBuildDto = { name: 'Updated Build' };
      mockBuildsService.update.mockRejectedValue(new NotFoundException());

      await expect(controller.update('1', updateBuildDto, req)).rejects.toThrow(NotFoundException);
    });
  });

  describe('remove', () => {
    it('should remove a build', async () => {
      const req = { user: { userId: 1 } };
      const result = { id: 1, name: 'Test Build', description: 'Test Description', userId: 1 };
      mockBuildsService.remove.mockResolvedValue(result);

      expect(await controller.remove('1', req)).toBe(result);
      expect(service.remove).toHaveBeenCalledWith(1, req.user.userId);
    });

    it('should throw NotFoundException if build to remove is not found', async () => {
        const req = { user: { userId: 1 } };
        mockBuildsService.remove.mockRejectedValue(new NotFoundException());
  
        await expect(controller.remove('1', req)).rejects.toThrow(NotFoundException);
      });
  });

  describe('getGallery', () => {
    it('should return gallery builds for authenticated user', async () => {
      const req = { user: { userId: 1 } };
      const result = {
        builds: [
          {
            id: 1,
            name: 'Test Build',
            user: { id: 2, username: 'builder1' },
            voteCount: 5,
            isVotedByUser: true,
          },
        ],
        pagination: {
          limit: 10,
          totalCount: 1,
          hasNextPage: false,
          cursor: '1',
        }
      };
      mockBuildsService.findAllPublic.mockResolvedValue(result);

      expect(await controller.getGallery(req)).toBe(result);
      expect(service.findAllPublic).toHaveBeenCalledWith(req.user.userId, 'newest', 10, undefined);
    });

    it('should return gallery builds for unauthenticated user', async () => {
      const req = {};
      const result = {
        builds: [
          {
            id: 1,
            name: 'Test Build',
            user: { id: 2, username: 'builder1' },
            voteCount: 5,
            isVotedByUser: false,
          },
        ],
        pagination: {
          limit: 10,
          totalCount: 1,
          hasNextPage: false,
          cursor: '1',
        }
      };
      mockBuildsService.findAllPublic.mockResolvedValue(result);

      expect(await controller.getGallery(req)).toBe(result);
      expect(service.findAllPublic).toHaveBeenCalledWith(undefined, 'newest', 10, undefined);
    });

    it('should handle query parameters correctly', async () => {
      const req = { user: { userId: 1 } };
      const result = {
        builds: [],
        pagination: {
          limit: 20,
          totalCount: 0,
          hasNextPage: false,
          cursor: null,
        }
      };
      mockBuildsService.findAllPublic.mockResolvedValue(result);

      expect(await controller.getGallery(req, 'top', '20', 'cursor123')).toBe(result);
      expect(service.findAllPublic).toHaveBeenCalledWith(req.user.userId, 'top', 20, 'cursor123');
    });

    it('should use default parameters when invalid values provided', async () => {
      const req = { user: { userId: 1 } };
      const result = {
        builds: [],
        pagination: {
          limit: 10,
          totalCount: 0,
          hasNextPage: false,
          cursor: null,
        }
      };
      mockBuildsService.findAllPublic.mockResolvedValue(result);

      expect(await controller.getGallery(req, 'invalid_sort', 'invalid_limit')).toBe(result);
      expect(service.findAllPublic).toHaveBeenCalledWith(req.user.userId, 'newest', 10, undefined);
    });
  });

  describe('toggleVote', () => {
    it('should add vote for a build', async () => {
      const req = { user: { userId: 1 } };
      const result = { voted: true, message: 'Vote added' };
      mockBuildsService.toggleVote.mockResolvedValue(result);

      expect(await controller.toggleVote('1', req)).toBe(result);
      expect(service.toggleVote).toHaveBeenCalledWith(1, req.user.userId);
    });

    it('should remove vote for a build', async () => {
      const req = { user: { userId: 1 } };
      const result = { voted: false, message: 'Vote removed' };
      mockBuildsService.toggleVote.mockResolvedValue(result);

      expect(await controller.toggleVote('1', req)).toBe(result);
      expect(service.toggleVote).toHaveBeenCalledWith(1, req.user.userId);
    });

    it('should throw NotFoundException if build does not exist', async () => {
      const req = { user: { userId: 1 } };
      mockBuildsService.toggleVote.mockRejectedValue(new NotFoundException('Build not found'));

      await expect(controller.toggleVote('999', req)).rejects.toThrow(NotFoundException);
      expect(service.toggleVote).toHaveBeenCalledWith(999, req.user.userId);
    });
  });

  describe('reportBuild', () => {
    it('should add report for a build', async () => {
      const req = { user: { userId: 1 } };
      const result = { reported: true, message: 'Build reported successfully' };
      mockBuildsService.reportBuild.mockResolvedValue(result);

      expect(await controller.reportBuild('1', req)).toBe(result);
      expect(service.reportBuild).toHaveBeenCalledWith(1, req.user.userId);
    });

    it('should remove report for a build', async () => {
      const req = { user: { userId: 1 } };
      const result = { reported: false, message: 'Report removed successfully' };
      mockBuildsService.reportBuild.mockResolvedValue(result);

      expect(await controller.reportBuild('1', req)).toBe(result);
      expect(service.reportBuild).toHaveBeenCalledWith(1, req.user.userId);
    });

    it('should throw NotFoundException if build does not exist', async () => {
      const req = { user: { userId: 1 } };
      mockBuildsService.reportBuild.mockRejectedValue(new NotFoundException('Build not found'));

      await expect(controller.reportBuild('999', req)).rejects.toThrow(NotFoundException);
      expect(service.reportBuild).toHaveBeenCalledWith(999, req.user.userId);
    });

    it('should throw BadRequestException for invalid actions', async () => {
      const req = { user: { userId: 1 } };
      const badRequestError = { statusCode: 400, message: 'Cannot report your own build' };
      mockBuildsService.reportBuild.mockRejectedValue(badRequestError);

      await expect(controller.reportBuild('1', req)).rejects.toEqual(badRequestError);
      expect(service.reportBuild).toHaveBeenCalledWith(1, req.user.userId);
    });
  });

  describe('getSuggestedTags', () => {
    it('should return suggested tags based on components', async () => {
      const componentsDto = {
        case: 'Tofu60',
        pcb: 'DZ60',
        switches: 'Gateron Yellow',
        keycaps: 'GMK Olivia'
      };
      const result = ['tactile', 'budget-friendly', 'hotswap', '65-percent'];
      mockBuildsService.getSuggestedTags.mockResolvedValue(result);

      const req = { user: { userId: 1 } };
      expect(await controller.getSuggestedTags(componentsDto, req)).toBe(result);
      expect(service.getSuggestedTags).toHaveBeenCalledWith(componentsDto);
    });

    it('should return empty array when no components provided', async () => {
      const componentsDto = {};
      const result = [];
      mockBuildsService.getSuggestedTags.mockResolvedValue(result);

      const req = { user: { userId: 1 } };
      expect(await controller.getSuggestedTags(componentsDto, req)).toBe(result);
      expect(service.getSuggestedTags).toHaveBeenCalledWith(componentsDto);
    });

    it('should handle partial component data', async () => {
      const componentsDto = {
        case: 'Tofu60',
        switches: 'Gateron Yellow'
      };
      const result = ['tactile', 'budget-friendly'];
      mockBuildsService.getSuggestedTags.mockResolvedValue(result);

      const req = { user: { userId: 1 } };
      expect(await controller.getSuggestedTags(componentsDto, req)).toBe(result);
      expect(service.getSuggestedTags).toHaveBeenCalledWith(componentsDto);
    });

    it('should handle service errors gracefully', async () => {
      const componentsDto = {
        case: 'Tofu60',
        pcb: 'DZ60'
      };
      const error = new Error('Database error');
      mockBuildsService.getSuggestedTags.mockRejectedValue(error);

      const req = { user: { userId: 1 } };
      await expect(controller.getSuggestedTags(componentsDto, req)).rejects.toThrow(error);
      expect(service.getSuggestedTags).toHaveBeenCalledWith(componentsDto);
    });

    it('should handle invalid component names', async () => {
      const componentsDto = {
        case: 'Non-existent Case',
        pcb: 'Non-existent PCB',
        switches: 'Non-existent Switches'
      };
      const result = [];
      mockBuildsService.getSuggestedTags.mockResolvedValue(result);

      const req = { user: { userId: 1 } };
      expect(await controller.getSuggestedTags(componentsDto, req)).toBe(result);
      expect(service.getSuggestedTags).toHaveBeenCalledWith(componentsDto);
    });

    it('should handle empty string component values', async () => {
      const componentsDto = {
        case: '',
        pcb: '',
        switches: 'Gateron Yellow',
        keycaps: ''
      };
      const result = ['tactile'];
      mockBuildsService.getSuggestedTags.mockResolvedValue(result);

      const req = { user: { userId: 1 } };
      expect(await controller.getSuggestedTags(componentsDto, req)).toBe(result);
      expect(service.getSuggestedTags).toHaveBeenCalledWith(componentsDto);
    });
  });
}); 