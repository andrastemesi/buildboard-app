import { Test, TestingModule } from '@nestjs/testing';
import { BuildsService } from './builds.service';
import { PrismaService } from '../prisma/prisma.service';
import { NotFoundException } from '@nestjs/common';
import { CreateBuildDto } from './dto/create-build.dto';
import { UpdateBuildDto } from './dto/update-build.dto';

const mockPrismaService = {
  build: {
    create: jest.fn(),
    findMany: jest.fn(),
    findFirst: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  },
};

describe('BuildsService', () => {
  let service: BuildsService;
  let prisma: PrismaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        BuildsService,
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
      ],
    }).compile();

    service = module.get<BuildsService>(BuildsService);
    prisma = module.get<PrismaService>(PrismaService);
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create a build', async () => {
      const createBuildDto: CreateBuildDto = { name: 'Test Build', description: 'Test Description' };
      const userId = 1;
      const expectedResult = { id: 1, userId, ...createBuildDto, createdAt: new Date(), updatedAt: new Date() };

      mockPrismaService.build.create.mockResolvedValue(expectedResult);

      const result = await service.create(createBuildDto, userId);

      expect(result).toEqual(expectedResult);
      expect(prisma.build.create).toHaveBeenCalledWith({
        data: {
          userId,
          ...createBuildDto,
        },
      });
    });
  });

  describe('findAll', () => {
    it('should return all builds for a user', async () => {
      const userId = 1;
      const expectedResult = [{ id: 1, name: 'Test Build', description: 'Test Description', userId, createdAt: new Date(), updatedAt: new Date() }];
      mockPrismaService.build.findMany.mockResolvedValue(expectedResult);

      const result = await service.findAll(userId);
      expect(result).toEqual(expectedResult);
      expect(prisma.build.findMany).toHaveBeenCalledWith({ where: { userId } });
    });
  });

  describe('findOne', () => {
    it('should return a single build if found', async () => {
      const buildId = 1;
      const userId = 1;
      const expectedResult = { id: buildId, name: 'Test Build', userId, createdAt: new Date(), updatedAt: new Date() };
      mockPrismaService.build.findFirst.mockResolvedValue(expectedResult);

      const result = await service.findOne(buildId, userId);
      expect(result).toEqual(expectedResult);
      expect(prisma.build.findFirst).toHaveBeenCalledWith({ where: { id: buildId, userId } });
    });

    it('should return null if build is not found', async () => {
      const buildId = 1;
      const userId = 1;
      mockPrismaService.build.findFirst.mockResolvedValue(null);
      
      const result = await service.findOne(buildId, userId);
      expect(result).toBeNull();
    });
  });

  describe('update', () => {
    it('should update a build if it exists and belongs to the user', async () => {
      const buildId = 1;
      const userId = 1;
      const updateBuildDto: UpdateBuildDto = { name: 'Updated Name' };
      const existingBuild = { id: buildId, name: 'Old Name', userId };
      const updatedBuild = { ...existingBuild, ...updateBuildDto };

      mockPrismaService.build.findFirst.mockResolvedValue(existingBuild);
      mockPrismaService.build.update.mockResolvedValue(updatedBuild);

      const result = await service.update(buildId, userId, updateBuildDto);

      expect(result).toEqual(updatedBuild);
      expect(prisma.build.findFirst).toHaveBeenCalledWith({ where: { id: buildId, userId } });
      expect(prisma.build.update).toHaveBeenCalledWith({ where: { id: buildId }, data: updateBuildDto });
    });

    it('should throw NotFoundException if build to update is not found', async () => {
      const buildId = 1;
      const userId = 1;
      const updateBuildDto: UpdateBuildDto = { name: 'Updated Name' };
      mockPrismaService.build.findFirst.mockResolvedValue(null);

      await expect(service.update(buildId, userId, updateBuildDto)).rejects.toThrow(NotFoundException);
      expect(prisma.build.update).not.toHaveBeenCalled();
    });
  });

  describe('remove', () => {
    it('should remove a build if it exists and belongs to the user', async () => {
      const buildId = 1;
      const userId = 1;
      const existingBuild = { id: buildId, name: 'Test Build', userId };
      
      mockPrismaService.build.findFirst.mockResolvedValue(existingBuild);
      mockPrismaService.build.delete.mockResolvedValue(existingBuild);

      const result = await service.remove(buildId, userId);

      expect(result).toEqual(existingBuild);
      expect(prisma.build.findFirst).toHaveBeenCalledWith({ where: { id: buildId, userId } });
      expect(prisma.build.delete).toHaveBeenCalledWith({ where: { id: buildId } });
    });

    it('should throw NotFoundException if build to remove is not found', async () => {
      const buildId = 1;
      const userId = 1;
      mockPrismaService.build.findFirst.mockResolvedValue(null);

      await expect(service.remove(buildId, userId)).rejects.toThrow(NotFoundException);
      expect(prisma.build.delete).not.toHaveBeenCalled();
    });
  });
}); 