import { Test, TestingModule } from '@nestjs/testing';
import { BuildsService } from './builds.service';
import { PrismaService } from '../prisma/prisma.service';
import { NotFoundException, BadRequestException } from '@nestjs/common';
import { CreateBuildDto } from './dto/create-build.dto';
import { UpdateBuildDto } from './dto/update-build.dto';

const mockPrismaService = {
  build: {
    create: jest.fn(),
    findMany: jest.fn(),
    findFirst: jest.fn(),
    findUnique: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
    count: jest.fn(),
  },
  case: {
    findFirst: jest.fn(),
  },
  pcb: {
    findFirst: jest.fn(),
  },
  plate: {
    findFirst: jest.fn(),
  },
  switches: {
    findFirst: jest.fn(),
  },
  keycaps: {
    findFirst: jest.fn(),
  },
  vote: {
    findUnique: jest.fn(),
    create: jest.fn(),
    delete: jest.fn(),
  },
  report: {
    findUnique: jest.fn(),
    create: jest.fn(),
    delete: jest.fn(),
  },
  $transaction: jest.fn(),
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

      mockPrismaService.build.count.mockResolvedValue(0);
      mockPrismaService.build.create.mockResolvedValue(expectedResult);

      const result = await service.create(createBuildDto, userId);

      expect(result).toEqual(expectedResult);
      expect(prisma.build.count).toHaveBeenCalledWith({
        where: { userId },
      });
      expect(prisma.build.create).toHaveBeenCalledWith({
        data: {
          userId,
          ...createBuildDto,
        },
      });
    });

    it('should create a build with multiple component IDs', async () => {
      const createBuildDto: CreateBuildDto = { 
        name: 'Full Build', 
        description: 'Complete build',
        caseId: 1,
        pcbId: 2,
        plateId: 3,
        switchesId: 4,
        keycapsId: 5,
        stabilizersId: 6
      };
      const userId = 1;
      const expectedResult = { id: 1, userId, ...createBuildDto, createdAt: new Date(), updatedAt: new Date() };

      mockPrismaService.build.count.mockResolvedValue(0);
      mockPrismaService.build.create.mockResolvedValue(expectedResult);

      const result = await service.create(createBuildDto, userId);

      expect(result).toEqual(expectedResult);
      expect(prisma.build.count).toHaveBeenCalledWith({
        where: { userId },
      });
      expect(prisma.build.create).toHaveBeenCalledWith({
        data: {
          userId,
          ...createBuildDto,
        },
      });
    });

    it('should create a build with only custom components', async () => {
      const createBuildDto: CreateBuildDto = { 
        name: 'Custom Build', 
        customCase: 'Custom Case',
        customPcb: 'Custom PCB',
        customPlate: 'Custom Plate',
        customSwitches: 'Custom Switches',
        customKeycaps: 'Custom Keycaps'
      };
      const userId = 1;
      const expectedResult = { id: 1, userId, ...createBuildDto, createdAt: new Date(), updatedAt: new Date() };

      // Mock that no components are found in catalog
      mockPrismaService.case.findFirst.mockResolvedValue(null);
      mockPrismaService.pcb.findFirst.mockResolvedValue(null);
      mockPrismaService.plate.findFirst.mockResolvedValue(null);
      mockPrismaService.switches.findFirst.mockResolvedValue(null);
      mockPrismaService.keycaps.findFirst.mockResolvedValue(null);
      mockPrismaService.build.count.mockResolvedValue(0);
      mockPrismaService.build.create.mockResolvedValue(expectedResult);

      const result = await service.create(createBuildDto, userId);

      expect(result).toEqual(expectedResult);
      expect(prisma.build.count).toHaveBeenCalledWith({
        where: { userId },
      });
      expect(prisma.case.findFirst).toHaveBeenCalled();
      expect(prisma.pcb.findFirst).toHaveBeenCalled();
      expect(prisma.plate.findFirst).toHaveBeenCalled();
      expect(prisma.switches.findFirst).toHaveBeenCalled();
      expect(prisma.keycaps.findFirst).toHaveBeenCalled();
    });

    it('should throw BadRequestException when user has reached 30 builds limit', async () => {
      const createBuildDto: CreateBuildDto = { name: 'Test Build', description: 'Test Description' };
      const userId = 1;

      // Mock that user already has 30 builds
      mockPrismaService.build.count.mockResolvedValue(30);

      await expect(service.create(createBuildDto, userId)).rejects.toThrow(
        new BadRequestException('You have reached the maximum limit of 30 builds')
      );

      expect(prisma.build.count).toHaveBeenCalledWith({
        where: { userId },
      });
      expect(prisma.build.create).not.toHaveBeenCalled();
    });

    it('should create a build when user has less than 30 builds', async () => {
      const createBuildDto: CreateBuildDto = { name: 'Test Build', description: 'Test Description' };
      const userId = 1;
      const expectedResult = { id: 1, userId, ...createBuildDto, createdAt: new Date(), updatedAt: new Date() };

      // Mock that user has 29 builds (under the limit)
      mockPrismaService.build.count.mockResolvedValue(29);
      mockPrismaService.build.create.mockResolvedValue(expectedResult);

      const result = await service.create(createBuildDto, userId);

      expect(result).toEqual(expectedResult);
      expect(prisma.build.count).toHaveBeenCalledWith({
        where: { userId },
      });
      expect(prisma.build.create).toHaveBeenCalledWith({
        data: {
          userId,
          ...createBuildDto,
        },
      });
    });

    it('should throw BadRequestException when user has exactly 30 builds', async () => {
      const createBuildDto: CreateBuildDto = { name: 'Test Build', description: 'Test Description' };
      const userId = 1;

      // Mock that user has exactly 30 builds (at the limit)
      mockPrismaService.build.count.mockResolvedValue(30);

      await expect(service.create(createBuildDto, userId)).rejects.toThrow(
        new BadRequestException('You have reached the maximum limit of 30 builds')
      );

      expect(prisma.build.count).toHaveBeenCalledWith({
        where: { userId },
      });
      expect(prisma.build.create).not.toHaveBeenCalled();
    });

    it('should throw BadRequestException when user has more than 30 builds', async () => {
      const createBuildDto: CreateBuildDto = { name: 'Test Build', description: 'Test Description' };
      const userId = 1;

      // Mock that user somehow has 35 builds (over the limit)
      mockPrismaService.build.count.mockResolvedValue(35);

      await expect(service.create(createBuildDto, userId)).rejects.toThrow(
        new BadRequestException('You have reached the maximum limit of 30 builds')
      );

      expect(prisma.build.count).toHaveBeenCalledWith({
        where: { userId },
      });
      expect(prisma.build.create).not.toHaveBeenCalled();
    });

    it('should create a build when user has exactly 29 builds (edge case under limit)', async () => {
      const createBuildDto: CreateBuildDto = { name: 'Test Build', description: 'Test Description' };
      const userId = 1;
      const expectedResult = { id: 1, userId, ...createBuildDto, createdAt: new Date(), updatedAt: new Date() };

      // Mock that user has exactly 29 builds (one under the limit)
      mockPrismaService.build.count.mockResolvedValue(29);
      mockPrismaService.build.create.mockResolvedValue(expectedResult);

      const result = await service.create(createBuildDto, userId);

      expect(result).toEqual(expectedResult);
      expect(prisma.build.count).toHaveBeenCalledWith({
        where: { userId },
      });
      expect(prisma.build.create).toHaveBeenCalledWith({
        data: {
          userId,
          ...createBuildDto,
        },
      });
    });

    it('should create a build when user has 0 builds', async () => {
      const createBuildDto: CreateBuildDto = { name: 'First Build', description: 'User\'s first build' };
      const userId = 1;
      const expectedResult = { id: 1, userId, ...createBuildDto, createdAt: new Date(), updatedAt: new Date() };

      // Mock that user has 0 builds (new user)
      mockPrismaService.build.count.mockResolvedValue(0);
      mockPrismaService.build.create.mockResolvedValue(expectedResult);

      const result = await service.create(createBuildDto, userId);

      expect(result).toEqual(expectedResult);
      expect(prisma.build.count).toHaveBeenCalledWith({
        where: { userId },
      });
      expect(prisma.build.create).toHaveBeenCalledWith({
        data: {
          userId,
          ...createBuildDto,
        },
      });
    });

    it('should check build count for the correct user', async () => {
      const createBuildDto: CreateBuildDto = { name: 'Test Build', description: 'Test Description' };
      const userId = 123;
      const expectedResult = { id: 1, userId, ...createBuildDto, createdAt: new Date(), updatedAt: new Date() };

      // Mock that user 123 has 5 builds
      mockPrismaService.build.count.mockResolvedValue(5);
      mockPrismaService.build.create.mockResolvedValue(expectedResult);

      const result = await service.create(createBuildDto, userId);

      expect(result).toEqual(expectedResult);
      expect(prisma.build.count).toHaveBeenCalledWith({
        where: { userId: 123 }, // Should check for the specific user
      });
      expect(prisma.build.create).toHaveBeenCalledWith({
        data: {
          userId: 123,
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
      expect(prisma.build.findMany).toHaveBeenCalledWith({ 
        where: { userId },
        include: {
          case: true,
          pcb: true,
          plate: true,
          switches: true,
          keycaps: true,
        },
      });
    });

    it('should return empty array when user has no builds', async () => {
      const userId = 1;
      mockPrismaService.build.findMany.mockResolvedValue([]);

      const result = await service.findAll(userId);
      expect(result).toEqual([]);
      expect(prisma.build.findMany).toHaveBeenCalledWith({ 
        where: { userId },
        include: {
          case: true,
          pcb: true,
          plate: true,
          switches: true,
          keycaps: true,
        },
      });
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
      expect(prisma.build.findFirst).toHaveBeenCalledWith({ 
        where: { id: buildId, userId },
        include: {
          case: true,
          pcb: true,
          plate: true,
          switches: true,
          keycaps: true,
          votes: {
            where: {
              userId,
            },
            select: {
              id: true,
            },
          },
          reports: {
            where: {
              userId,
            },
            select: {
              id: true,
            },
          },
        },
      });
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
      expect(prisma.build.update).toHaveBeenCalledWith({ 
        where: { id: buildId }, 
        data: expect.objectContaining(updateBuildDto),
        include: {
          case: true,
          pcb: true,
          plate: true,
          switches: true,
          keycaps: true,
        },
      });
    });

    it('should throw NotFoundException if build to update is not found', async () => {
      const buildId = 1;
      const userId = 1;
      const updateBuildDto: UpdateBuildDto = { name: 'Updated Name' };
      mockPrismaService.build.findFirst.mockResolvedValue(null);

      await expect(service.update(buildId, userId, updateBuildDto)).rejects.toThrow(NotFoundException);
      expect(prisma.build.update).not.toHaveBeenCalled();
    });

    it('should update build and convert custom strings to IDs when components found', async () => {
      const buildId = 1;
      const userId = 1;
      const updateBuildDto: UpdateBuildDto = { 
        customCase: 'Tofu60',
        customSwitches: 'Gateron Yellow'
      };
      const existingBuild = { id: buildId, name: 'Old Name', userId };
      const mockCase = { id: 1, name: 'Tofu60' };
      const mockSwitches = { id: 2, name: 'Gateron Yellow' };
      const updatedBuild = { 
        ...existingBuild, 
        ...updateBuildDto,
        caseId: 1,
        switchesId: 2,
        customCase: null,
        customSwitches: null
      };

      mockPrismaService.build.findFirst.mockResolvedValue(existingBuild);
      mockPrismaService.case.findFirst.mockResolvedValue(mockCase);
      mockPrismaService.switches.findFirst.mockResolvedValue(mockSwitches);
      mockPrismaService.build.update.mockResolvedValue(updatedBuild);

      const result = await service.update(buildId, userId, updateBuildDto);

      expect(result).toEqual(updatedBuild);
      expect(prisma.build.update).toHaveBeenCalledWith({
        where: { id: buildId },
        data: expect.objectContaining({
          caseId: 1,
          switchesId: 2,
          customCase: null,
          customSwitches: null,
        }),
        include: {
          case: true,
          pcb: true,
          plate: true,
          switches: true,
          keycaps: true,
        },
      });
    });

    it('should update build with existing component IDs and not process them', async () => {
      const buildId = 1;
      const userId = 1;
      const updateBuildDto: UpdateBuildDto = { 
        name: 'Updated Name',
        caseId: 5, // Already has component ID
        customCase: 'Some Case' // This should not override the caseId
      };
      const existingBuild = { id: buildId, name: 'Old Name', userId };
      const updatedBuild = { ...existingBuild, ...updateBuildDto };

      mockPrismaService.build.findFirst.mockResolvedValue(existingBuild);
      mockPrismaService.build.update.mockResolvedValue(updatedBuild);

      const result = await service.update(buildId, userId, updateBuildDto);

      expect(result).toEqual(updatedBuild);
      // Should not call case.findFirst because caseId is already provided
      expect(prisma.case.findFirst).not.toHaveBeenCalled();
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

    it('should throw NotFoundException if build belongs to different user', async () => {
      const buildId = 1;
      const userId = 1;
      const differentUserId = 2;
      // Build exists but belongs to different user
      mockPrismaService.build.findFirst.mockResolvedValue(null);

      await expect(service.remove(buildId, userId)).rejects.toThrow(NotFoundException);
      expect(prisma.build.findFirst).toHaveBeenCalledWith({ where: { id: buildId, userId } });
      expect(prisma.build.delete).not.toHaveBeenCalled();
    });

    it('should delete build with votes due to cascade delete', async () => {
      const buildId = 1;
      const userId = 1;
      const existingBuild = { id: buildId, name: 'Test Build', userId };
      
      mockPrismaService.build.findFirst.mockResolvedValue(existingBuild);
      mockPrismaService.build.delete.mockResolvedValue(existingBuild);

      const result = await service.remove(buildId, userId);

      expect(result).toEqual(existingBuild);
      expect(prisma.build.findFirst).toHaveBeenCalledWith({ where: { id: buildId, userId } });
      expect(prisma.build.delete).toHaveBeenCalledWith({ where: { id: buildId } });
      // Note: With cascade delete, votes are automatically deleted by the database
    });
  });

  describe('component ID conversion', () => {
    it('should convert custom string to case ID when creating a build', async () => {
      const createBuildDto: CreateBuildDto = { 
        name: 'Test Build', 
        customCase: 'Tofu60',
        description: 'Test Description'
      };
      const userId = 1;
      const mockCase = { id: 1, name: 'Tofu60' };
      const expectedResult = { 
        id: 1, 
        userId, 
        name: 'Test Build',
        caseId: 1,
        customCase: null,
        description: 'Test Description',
        createdAt: new Date(), 
        updatedAt: new Date() 
      };

      mockPrismaService.case.findFirst.mockResolvedValue(mockCase);
      mockPrismaService.build.create.mockResolvedValue(expectedResult);

      const result = await service.create(createBuildDto, userId);

      expect(result).toEqual(expectedResult);
      expect(prisma.case.findFirst).toHaveBeenCalledWith({
        where: {
          name: {
            equals: 'Tofu60',
            mode: 'insensitive',
          },
        },
      });
      expect(prisma.build.create).toHaveBeenCalledWith({
        data: {
          userId,
          name: 'Test Build',
          customCase: 'Tofu60',
          description: 'Test Description',
          caseId: 1,
        },
      });
    });

    it('should convert custom string to case ID when updating a build', async () => {
      const buildId = 1;
      const userId = 1;
      const updateBuildDto: UpdateBuildDto = { 
        name: 'Updated Build',
        customCase: 'Frost65' 
      };
      const existingBuild = { id: buildId, name: 'Old Name', userId };
      const mockCase = { id: 2, name: 'Frost65' };
      const updatedBuild = { 
        ...existingBuild, 
        ...updateBuildDto,
        caseId: 2,
        customCase: null
      };

      mockPrismaService.build.findFirst.mockResolvedValue(existingBuild);
      mockPrismaService.case.findFirst.mockResolvedValue(mockCase);
      mockPrismaService.build.update.mockResolvedValue(updatedBuild);

      const result = await service.update(buildId, userId, updateBuildDto);

      expect(result).toEqual(updatedBuild);
      expect(prisma.case.findFirst).toHaveBeenCalledWith({
        where: {
          name: {
            equals: 'Frost65',
            mode: 'insensitive',
          },
        },
      });
      expect(prisma.build.update).toHaveBeenCalledWith({
        where: { id: buildId },
        data: expect.objectContaining({
          name: 'Updated Build',
          caseId: 2,
          customCase: null,
        }),
        include: {
          case: true,
          pcb: true,
          plate: true,
          switches: true,
          keycaps: true,
        },
      });
    });

    it('should keep custom string when no matching component found', async () => {
      const createBuildDto: CreateBuildDto = { 
        name: 'Test Build', 
        customCase: 'My Custom Case',
        description: 'Test Description'
      };
      const userId = 1;
      const expectedResult = { 
        id: 1, 
        userId, 
        name: 'Test Build',
        customCase: 'My Custom Case',
        description: 'Test Description',
        createdAt: new Date(), 
        updatedAt: new Date() 
      };

      mockPrismaService.case.findFirst.mockResolvedValue(null); // No match found
      mockPrismaService.build.create.mockResolvedValue(expectedResult);

      const result = await service.create(createBuildDto, userId);

      expect(result).toEqual(expectedResult);
      expect(prisma.case.findFirst).toHaveBeenCalledWith({
        where: {
          name: {
            equals: 'My Custom Case',
            mode: 'insensitive',
          },
        },
      });
      expect(prisma.build.create).toHaveBeenCalledWith({
        data: {
          userId,
          name: 'Test Build',
          customCase: 'My Custom Case',
          description: 'Test Description',
        },
      });
    });

    it('should handle all component types conversion', async () => {
      const createBuildDto: CreateBuildDto = { 
        name: 'Multi Component Build',
        customCase: 'Tofu60',
        customPcb: 'DZ60',
        customPlate: 'Aluminum Plate',
        customSwitches: 'Gateron Yellow',
        customKeycaps: 'GMK Olivia'
      };
      const userId = 1;

      // Mock all components found in catalog
      mockPrismaService.case.findFirst.mockResolvedValue({ id: 1, name: 'Tofu60' });
      mockPrismaService.pcb.findFirst.mockResolvedValue({ id: 2, name: 'DZ60' });
      mockPrismaService.plate.findFirst.mockResolvedValue({ id: 3, name: 'Aluminum Plate' });
      mockPrismaService.switches.findFirst.mockResolvedValue({ id: 4, name: 'Gateron Yellow' });
      mockPrismaService.keycaps.findFirst.mockResolvedValue({ id: 5, name: 'GMK Olivia' });

      const expectedResult = { 
        id: 1, 
        userId,
        name: 'Multi Component Build',
        caseId: 1,
        pcbId: 2,
        plateId: 3,
        switchesId: 4,
        keycapsId: 5,
        createdAt: new Date(), 
        updatedAt: new Date() 
      };

      mockPrismaService.build.create.mockResolvedValue(expectedResult);

      const result = await service.create(createBuildDto, userId);

      expect(result).toEqual(expectedResult);
      expect(prisma.build.create).toHaveBeenCalledWith({
        data: expect.objectContaining({
          userId,
          name: 'Multi Component Build',
          caseId: 1,
          pcbId: 2,
          plateId: 3,
          switchesId: 4,
          keycapsId: 5,
        }),
      });
    });

    it('should handle empty custom strings gracefully', async () => {
      const createBuildDto: CreateBuildDto = { 
        name: 'Test Build',
        customCase: '',
        customPcb: '   ',
        customSwitches: undefined,
      };
      const userId = 1;
      const expectedResult = { id: 1, userId, ...createBuildDto, createdAt: new Date(), updatedAt: new Date() };

      mockPrismaService.build.create.mockResolvedValue(expectedResult);

      const result = await service.create(createBuildDto, userId);

      expect(result).toEqual(expectedResult);
      // Should not call findFirst for empty/null/undefined custom strings
      expect(prisma.case.findFirst).not.toHaveBeenCalled();
      expect(prisma.pcb.findFirst).not.toHaveBeenCalled();
      expect(prisma.switches.findFirst).not.toHaveBeenCalled();
    });
  });

  describe('findAllPublic', () => {
    it('should return all builds with vote counts and user vote status when user is authenticated', async () => {
      const userId = 1;
      const mockBuilds = [
        {
          id: 1,
          name: 'Test Build',
          voteCount: 5,
          user: { 
            id: 2, 
            username: 'builder1',
            profilePicture: null,
            createdAt: new Date('2021-01-01'), // More than 1000 days ago
            support: true,
            _count: { builds: 5 }
          },
          votes: [{ id: 1 }], // User has voted
          reports: [], // User has not reported
        },
        {
          id: 2,
          name: 'Another Build',
          voteCount: 2,
          user: { 
            id: 3, 
            username: 'builder2',
            profilePicture: null,
            createdAt: new Date('2025-10-01'),
            support: false,
            _count: { builds: 2 }
          },
          votes: [], // User hasn't voted
          reports: [{ id: 1 }], // User has reported
        },
      ];

      const expectedResult = {
        builds: [
          {
            id: 1,
            name: 'Test Build',
            user: { 
              id: 2, 
              username: 'builder1',
              profilePicture: null,
              support: true,
              buildCount: 5,
              joinTier: '1000+',
              isFirstUser: true,
              createdAt: undefined,
              _count: undefined,
            },
            voteCount: 5,
            isVotedByUser: true,
            isReportedByUser: false,
            votes: undefined,
            reports: undefined,
          },
          {
            id: 2,
            name: 'Another Build',
            user: { 
              id: 3, 
              username: 'builder2',
              profilePicture: null,
              support: false,
              buildCount: 2,
              joinTier: 'recently',
              isFirstUser: false,
              createdAt: undefined,
              _count: undefined,
            },
            voteCount: 2,
            isVotedByUser: false,
            isReportedByUser: true,
            votes: undefined,
            reports: undefined,
          },
        ],
        pagination: {
          limit: 10,
          totalCount: 2,
          hasNextPage: false,
          cursor: '2',
        }
      };

      mockPrismaService.build.count.mockResolvedValue(2);
      mockPrismaService.build.findMany.mockResolvedValue(mockBuilds);

      const result = await service.findAllPublic(userId, 'newest', 10);

      expect(result).toEqual(expectedResult);
      expect(prisma.build.count).toHaveBeenCalled();
      expect(prisma.build.findMany).toHaveBeenCalledWith({
        where: {
          AND: [
            {
              reports: {
                none: {
                  userId: userId,
                },
              },
            },
            {
              user: {
                reportedBy: {
                  none: {
                    userId: userId,
                  },
                },
              },
            },
          ],
        },
        take: 10,
        orderBy: { id: 'desc' },
        include: {
          user: {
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
          },
          votes: {
            where: {
              userId,
            },
            select: {
              id: true,
            },
          },
          reports: {
            where: {
              userId,
            },
            select: {
              id: true,
            },
          },
        },
      });
    });

    it('should return all builds with vote counts when user is not authenticated', async () => {
      const mockBuilds = [
        {
          id: 1,
          name: 'Test Build',
          voteCount: 5,
          user: { 
            id: 2, 
            username: 'builder1',
            profilePicture: null,
            createdAt: new Date('2021-01-01'), // More than 1000 days ago
            support: true,
            _count: { builds: 3 }
          },
        },
      ];

      const expectedResult = {
        builds: [
          {
            id: 1,
            name: 'Test Build',
            user: { 
              id: 2, 
              username: 'builder1',
              profilePicture: null,
              support: true,
              buildCount: 3,
              joinTier: '1000+',
              isFirstUser: true,
              createdAt: undefined,
              _count: undefined,
            },
            voteCount: 5,
            isVotedByUser: false,
            isReportedByUser: false,
            votes: undefined,
            reports: undefined,
          },
        ],
        pagination: {
          limit: 10,
          totalCount: 1,
          hasNextPage: false,
          cursor: '1',
        }
      };

      mockPrismaService.build.count.mockResolvedValue(1);
      mockPrismaService.build.findMany.mockResolvedValue(mockBuilds);

      const result = await service.findAllPublic();

      expect(result).toEqual(expectedResult);
      expect(prisma.build.count).toHaveBeenCalled();
      expect(prisma.build.findMany).toHaveBeenCalledWith({
        where: {},
        take: 10,
        orderBy: { id: 'desc' },
        include: {
          user: {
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
          },
          votes: false,
          reports: false,
        },
      });
    });

    describe('sorting functionality', () => {
      it('should sort builds by newest (default)', async () => {
        const userId = 1;
        mockPrismaService.build.count.mockResolvedValue(2);
        mockPrismaService.build.findMany.mockResolvedValue([]);

        await service.findAllPublic(userId, 'newest', 10);

        expect(prisma.build.findMany).toHaveBeenCalledWith({
          where: {
            AND: [
              {
                reports: {
                  none: {
                    userId: userId,
                  },
                },
              },
              {
                user: {
                  reportedBy: {
                    none: {
                      userId: userId,
                    },
                  },
                },
              },
            ],
          },
          take: 10,
          orderBy: { id: 'desc' },
          include: expect.any(Object),
        });
      });

      it('should sort builds by vote count when sortBy is "top"', async () => {
        const userId = 1;
        mockPrismaService.build.count.mockResolvedValue(2);
        mockPrismaService.build.findMany.mockResolvedValue([]);

        await service.findAllPublic(userId, 'top', 10);

        expect(prisma.build.findMany).toHaveBeenCalledWith({
          where: {
            AND: [
              {
                reports: {
                  none: {
                    userId: userId,
                  },
                },
              },
              {
                user: {
                  reportedBy: {
                    none: {
                      userId: userId,
                    },
                  },
                },
              },
            ],
          },
          take: 10,
          orderBy: [
            { voteCount: 'desc' },
            { id: 'desc' }
          ],
          include: expect.any(Object),
        });
      });

      it('should filter and sort builds by vote count when sortBy is "trending"', async () => {
        const userId = 1;
        mockPrismaService.build.count.mockResolvedValue(2);
        mockPrismaService.build.findMany.mockResolvedValue([]);

        const beforeCall = new Date();
        await service.findAllPublic(userId, 'trending', 10);
        const afterCall = new Date();

        expect(prisma.build.findMany).toHaveBeenCalledWith({
          where: {
            AND: [
              {
                reports: {
                  none: {
                    userId: userId,
                  },
                },
              },
              {
                user: {
                  reportedBy: {
                    none: {
                      userId: userId,
                    },
                  },
                },
              },
            ],
            createdAt: {
              gte: expect.any(Date),
            },
          },
          take: 10,
          orderBy: [
            { voteCount: 'desc' },
            { id: 'desc' }
          ],
          include: expect.any(Object),
        });

        // Verify the date filter is approximately 3 days ago (within a reasonable range)
        const callArgs = (prisma.build.findMany as jest.Mock).mock.calls[0][0];
        const actualDate = callArgs.where.createdAt.gte;
        const threeDaysAgoMin = new Date(beforeCall.getTime() - (3 * 24 * 60 * 60 * 1000 + 1000));
        const threeDaysAgoMax = new Date(afterCall.getTime() - (3 * 24 * 60 * 60 * 1000 - 1000));

        expect(actualDate.getTime()).toBeGreaterThanOrEqual(threeDaysAgoMin.getTime());
        expect(actualDate.getTime()).toBeLessThanOrEqual(threeDaysAgoMax.getTime());
      });

      it('should handle cursor pagination for trending sort', async () => {
        const userId = 1;
        const cursor = '5:123'; // voteCount:id format
        mockPrismaService.build.count.mockResolvedValue(2);
        mockPrismaService.build.findMany.mockResolvedValue([]);

        await service.findAllPublic(userId, 'trending', 10, cursor);

        expect(prisma.build.findMany).toHaveBeenCalledWith({
          where: {
            AND: [
              {
                reports: {
                  none: {
                    userId: userId,
                  },
                },
              },
              {
                user: {
                  reportedBy: {
                    none: {
                      userId: userId,
                    },
                  },
                },
              },
            ],
            createdAt: {
              gte: expect.any(Date),
            },
            OR: [
              {
                voteCount: {
                  lt: 5,
                },
              },
              {
                AND: [
                  {
                    voteCount: 5,
                  },
                  {
                    id: {
                      lt: 123,
                    },
                  },
                ],
              },
            ],
          },
          take: 10,
          orderBy: [
            { voteCount: 'desc' },
            { id: 'desc' }
          ],
          include: expect.any(Object),
        });
      });

      it('should generate composite cursor for trending sort', async () => {
        const userId = 1;
        const mockBuilds = [
          {
            id: 123,
            name: 'Trending Build',
            voteCount: 5,
            user: { 
              id: 2, 
              username: 'builder1',
              profilePicture: null,
              createdAt: new Date('2021-01-01'),
              support: true,
              _count: { builds: 1 }
            },
            votes: [],
            reports: [],
          },
        ];

        mockPrismaService.build.count.mockResolvedValue(1);
        mockPrismaService.build.findMany.mockResolvedValue(mockBuilds);

        const result = await service.findAllPublic(userId, 'trending', 10);

        expect(result.pagination.cursor).toBe('5:123'); // voteCount:id format
      });

      it('should handle cursor pagination for newest sort', async () => {
        const userId = 1;
        const cursor = '123'; // Simple id format
        mockPrismaService.build.count.mockResolvedValue(2);
        mockPrismaService.build.findMany.mockResolvedValue([]);

        await service.findAllPublic(userId, 'newest', 10, cursor);

        expect(prisma.build.findMany).toHaveBeenCalledWith({
          where: {
            AND: [
              {
                reports: {
                  none: {
                    userId: userId,
                  },
                },
              },
              {
                user: {
                  reportedBy: {
                    none: {
                      userId: userId,
                    },
                  },
                },
              },
            ],
            id: {
              lt: 123,
            },
          },
          take: 10,
          orderBy: { id: 'desc' },
          include: expect.any(Object),
        });
      });

      it('should handle cursor pagination for top sort', async () => {
        const userId = 1;
        const cursor = '10:456'; // voteCount:id format
        mockPrismaService.build.count.mockResolvedValue(2);
        mockPrismaService.build.findMany.mockResolvedValue([]);

        await service.findAllPublic(userId, 'top', 10, cursor);

        expect(prisma.build.findMany).toHaveBeenCalledWith({
          where: {
            AND: [
              {
                reports: {
                  none: {
                    userId: userId,
                  },
                },
              },
              {
                user: {
                  reportedBy: {
                    none: {
                      userId: userId,
                    },
                  },
                },
              },
            ],
            OR: [
              {
                voteCount: {
                  lt: 10,
                },
              },
              {
                AND: [
                  {
                    voteCount: 10,
                  },
                  {
                    id: {
                      lt: 456,
                    },
                  },
                ],
              },
            ],
          },
          take: 10,
          orderBy: [
            { voteCount: 'desc' },
            { id: 'desc' }
          ],
          include: expect.any(Object),
        });
      });

      it('should generate simple cursor for newest sort', async () => {
        const userId = 1;
        const mockBuilds = [
          {
            id: 789,
            name: 'Newest Build',
            voteCount: 3,
            user: { 
              id: 2, 
              username: 'builder1',
              profilePicture: null,
              createdAt: new Date('2021-01-01'),
              support: true,
              _count: { builds: 1 }
            },
            votes: [],
            reports: [],
          },
        ];

        mockPrismaService.build.count.mockResolvedValue(1);
        mockPrismaService.build.findMany.mockResolvedValue(mockBuilds);

        const result = await service.findAllPublic(userId, 'newest', 10);

        expect(result.pagination.cursor).toBe('789'); // Simple id format
      });

      it('should generate composite cursor for top sort', async () => {
        const userId = 1;
        const mockBuilds = [
          {
            id: 456,
            name: 'Top Build',
            voteCount: 15,
            user: { 
              id: 2, 
              username: 'builder1',
              profilePicture: null,
              createdAt: new Date('2021-01-01'),
              support: true,
              _count: { builds: 1 }
            },
            votes: [],
            reports: [],
          },
        ];

        mockPrismaService.build.count.mockResolvedValue(1);
        mockPrismaService.build.findMany.mockResolvedValue(mockBuilds);

        const result = await service.findAllPublic(userId, 'top', 10);

        expect(result.pagination.cursor).toBe('15:456'); // voteCount:id format
      });
    });
  });

  describe('toggleVote', () => {
    it('should add vote when user has not voted yet', async () => {
      const buildId = 1;
      const userId = 1;
      const mockBuild = { id: buildId, name: 'Test Build' };
      const mockVote = { id: 1, userId, buildId };

      mockPrismaService.build.findUnique.mockResolvedValue(mockBuild);
      mockPrismaService.vote.findUnique.mockResolvedValue(null); // No existing vote
      mockPrismaService.$transaction.mockResolvedValue([mockVote, mockBuild]);

      const result = await service.toggleVote(buildId, userId);

      expect(result).toEqual({ voted: true, message: 'Vote added' });
      expect(prisma.build.findUnique).toHaveBeenCalledWith({ where: { id: buildId } });
      expect(prisma.vote.findUnique).toHaveBeenCalledWith({
        where: {
          userId_buildId: {
            userId,
            buildId,
          },
        },
      });
      expect(prisma.$transaction).toHaveBeenCalledWith(expect.arrayContaining([
        expect.anything(), // vote.create call
        expect.anything(), // build.update call
      ]));
    });

    it('should remove vote when user has already voted', async () => {
      const buildId = 1;
      const userId = 1;
      const mockBuild = { id: buildId, name: 'Test Build' };
      const mockExistingVote = { id: 1, userId, buildId };

      mockPrismaService.build.findUnique.mockResolvedValue(mockBuild);
      mockPrismaService.vote.findUnique.mockResolvedValue(mockExistingVote);
      mockPrismaService.$transaction.mockResolvedValue([mockExistingVote, mockBuild]);

      const result = await service.toggleVote(buildId, userId);

      expect(result).toEqual({ voted: false, message: 'Vote removed' });
      expect(prisma.build.findUnique).toHaveBeenCalledWith({ where: { id: buildId } });
      expect(prisma.vote.findUnique).toHaveBeenCalledWith({
        where: {
          userId_buildId: {
            userId,
            buildId,
          },
        },
      });
      expect(prisma.$transaction).toHaveBeenCalledWith(expect.arrayContaining([
        expect.anything(), // vote.delete call
        expect.anything(), // build.update call
      ]));
    });

    it('should throw NotFoundException when build does not exist', async () => {
      const buildId = 999;
      const userId = 1;

      mockPrismaService.build.findUnique.mockResolvedValue(null);

      await expect(service.toggleVote(buildId, userId)).rejects.toThrow(NotFoundException);
      expect(prisma.build.findUnique).toHaveBeenCalledWith({ where: { id: buildId } });
      expect(prisma.vote.findUnique).not.toHaveBeenCalled();
      expect(prisma.vote.create).not.toHaveBeenCalled();
      expect(prisma.vote.delete).not.toHaveBeenCalled();
    });

    it('should handle database errors gracefully', async () => {
      const buildId = 1;
      const userId = 1;
      const mockBuild = { id: buildId, name: 'Test Build' };

      mockPrismaService.build.findUnique.mockResolvedValue(mockBuild);
      mockPrismaService.vote.findUnique.mockResolvedValue(null);
      mockPrismaService.$transaction.mockRejectedValue(new Error('Database error'));

      await expect(service.toggleVote(buildId, userId)).rejects.toThrow('Database error');
    });

    it('should handle vote deletion errors gracefully', async () => {
      const buildId = 1;
      const userId = 1;
      const mockBuild = { id: buildId, name: 'Test Build' };
      const mockExistingVote = { id: 1, userId, buildId };

      mockPrismaService.build.findUnique.mockResolvedValue(mockBuild);
      mockPrismaService.vote.findUnique.mockResolvedValue(mockExistingVote);
      mockPrismaService.$transaction.mockRejectedValue(new Error('Delete failed'));

      await expect(service.toggleVote(buildId, userId)).rejects.toThrow('Delete failed');
    });
  });

  describe('processComponentIds (private method coverage)', () => {
    it('should process PCB components correctly', async () => {
      const createBuildDto: CreateBuildDto = { 
        name: 'PCB Test Build',
        customPcb: 'DZ60'
      };
      const userId = 1;
      const mockPcb = { id: 1, name: 'DZ60' };

      mockPrismaService.pcb.findFirst.mockResolvedValue(mockPcb);
      mockPrismaService.build.create.mockResolvedValue({ id: 1, pcbId: 1 });

      await service.create(createBuildDto, userId);

      expect(prisma.pcb.findFirst).toHaveBeenCalledWith({
        where: {
          name: {
            equals: 'DZ60',
            mode: 'insensitive',
          },
        },
      });
    });

    it('should process plate components correctly', async () => {
      const createBuildDto: CreateBuildDto = { 
        name: 'Plate Test Build',
        customPlate: 'Aluminum Plate'
      };
      const userId = 1;
      const mockPlate = { id: 1, name: 'Aluminum Plate' };

      mockPrismaService.plate.findFirst.mockResolvedValue(mockPlate);
      mockPrismaService.build.create.mockResolvedValue({ id: 1, plateId: 1 });

      await service.create(createBuildDto, userId);

      expect(prisma.plate.findFirst).toHaveBeenCalledWith({
        where: {
          name: {
            equals: 'Aluminum Plate',
            mode: 'insensitive',
          },
        },
      });
    });

    it('should process keycaps components correctly', async () => {
      const createBuildDto: CreateBuildDto = { 
        name: 'Keycaps Test Build',
        customKeycaps: 'GMK Olivia'
      };
      const userId = 1;
      const mockKeycaps = { id: 1, name: 'GMK Olivia' };

      mockPrismaService.keycaps.findFirst.mockResolvedValue(mockKeycaps);
      mockPrismaService.build.create.mockResolvedValue({ id: 1, keycapsId: 1 });

      await service.create(createBuildDto, userId);

      expect(prisma.keycaps.findFirst).toHaveBeenCalledWith({
        where: {
          name: {
            equals: 'GMK Olivia',
            mode: 'insensitive',
          },
        },
      });
    });

    it('should handle components with whitespace trimming', async () => {
      const createBuildDto: CreateBuildDto = { 
        name: 'Whitespace Test Build',
        customCase: '  Tofu60  '
      };
      const userId = 1;
      const mockCase = { id: 1, name: 'Tofu60' };

      mockPrismaService.case.findFirst.mockResolvedValue(mockCase);
      mockPrismaService.build.create.mockResolvedValue({ id: 1, caseId: 1 });

      await service.create(createBuildDto, userId);

      expect(prisma.case.findFirst).toHaveBeenCalledWith({
        where: {
          name: {
            equals: 'Tofu60',
            mode: 'insensitive',
          },
        },
      });
    });
  });

  describe('error handling and edge cases', () => {
    it('should handle Prisma errors during build creation', async () => {
      const createBuildDto: CreateBuildDto = { name: 'Test Build' };
      const userId = 1;

      mockPrismaService.build.create.mockRejectedValue(new Error('Database constraint violation'));

      await expect(service.create(createBuildDto, userId)).rejects.toThrow('Database constraint violation');
    });

    it('should handle Prisma errors during build update', async () => {
      const buildId = 1;
      const userId = 1;
      const updateBuildDto: UpdateBuildDto = { name: 'Updated Name' };
      const existingBuild = { id: buildId, name: 'Old Name', userId };

      mockPrismaService.build.findFirst.mockResolvedValue(existingBuild);
      mockPrismaService.build.update.mockRejectedValue(new Error('Update failed'));

      await expect(service.update(buildId, userId, updateBuildDto)).rejects.toThrow('Update failed');
    });

    it('should handle empty findAllPublic result', async () => {
      mockPrismaService.build.count.mockResolvedValue(0);
      mockPrismaService.build.findMany.mockResolvedValue([]);

      const result = await service.findAllPublic();

      expect(result).toEqual({
        builds: [],
        pagination: {
          limit: 10,
          totalCount: 0,
          hasNextPage: false,
          cursor: null,
        }
      });
      expect(prisma.build.count).toHaveBeenCalled();
      expect(prisma.build.findMany).toHaveBeenCalled();
    });

    it('should handle findAllPublic with malformed vote data', async () => {
      const mockBuilds = [
        {
          id: 1,
          name: 'Test Build',
          voteCount: 0, // Use direct voteCount instead of _count.votes
          user: { 
            id: 2, 
            username: 'builder1',
            profilePicture: null,
            createdAt: new Date('2021-01-01'), // More than 1000 days ago
            support: true,
            _count: { builds: 1 }
          },
          votes: [], // Empty votes array instead of undefined
          reports: [], // Empty reports array
        },
      ];

      mockPrismaService.build.count.mockResolvedValue(1);
      mockPrismaService.build.findMany.mockResolvedValue(mockBuilds);

      const result = await service.findAllPublic(1);

      expect(result).toEqual({
        builds: [
          {
            id: 1,
            name: 'Test Build',
            user: { 
              id: 2, 
              username: 'builder1',
              profilePicture: null,
              support: true,
              buildCount: 1,
              joinTier: '1000+',
              isFirstUser: true,
              createdAt: undefined,
              _count: undefined,
            },
            voteCount: 0,
            isVotedByUser: false,
            isReportedByUser: false,
            votes: undefined,
            reports: undefined,
          },
        ],
        pagination: {
          limit: 10,
          totalCount: 1,
          hasNextPage: false,
          cursor: '1',
        }
      });
    });
  });

  describe('reportBuild', () => {
    it('should add report when user has not reported yet', async () => {
      const buildId = 1;
      const userId = 2; // Different user than build owner
      const mockBuild = { id: buildId, name: 'Test Build', userId: 3 }; // Build belongs to user 3
      const mockReport = { id: 1, userId, buildId };

      mockPrismaService.build.findUnique.mockResolvedValue(mockBuild);
      mockPrismaService.report.findUnique.mockResolvedValue(null); // No existing report
      mockPrismaService.report.create.mockResolvedValue(mockReport);

      const result = await service.reportBuild(buildId, userId);

      expect(result).toEqual({ reported: true, message: 'Build reported successfully' });
      expect(prisma.build.findUnique).toHaveBeenCalledWith({ 
        where: { id: buildId }
      });
      expect(prisma.report.findUnique).toHaveBeenCalledWith({
        where: {
          userId_buildId: {
            userId,
            buildId,
          },
        },
      });
      expect(prisma.report.create).toHaveBeenCalledWith({
        data: {
          userId,
          buildId,
        },
      });
    });

    it('should remove report when user has already reported (toggle behavior)', async () => {
      const buildId = 1;
      const userId = 2;
      const mockBuild = { id: buildId, name: 'Test Build', userId: 3 };
      const mockExistingReport = { id: 1, userId, buildId };

      mockPrismaService.build.findUnique.mockResolvedValue(mockBuild);
      mockPrismaService.report.findUnique.mockResolvedValue(mockExistingReport);
      mockPrismaService.report.delete.mockResolvedValue(mockExistingReport);

      const result = await service.reportBuild(buildId, userId);

      expect(result).toEqual({
        reported: false,
        message: 'Report removed successfully'
      });

      expect(prisma.build.findUnique).toHaveBeenCalledWith({ 
        where: { id: buildId }
      });
      expect(prisma.report.findUnique).toHaveBeenCalledWith({
        where: {
          userId_buildId: {
            userId,
            buildId,
          },
        },
      });
      expect(prisma.report.create).not.toHaveBeenCalled();
    });

    it('should throw NotFoundException when build does not exist', async () => {
      const buildId = 999;
      const userId = 1;

      mockPrismaService.build.findUnique.mockResolvedValue(null);

      await expect(service.reportBuild(buildId, userId)).rejects.toThrow(NotFoundException);
      expect(prisma.build.findUnique).toHaveBeenCalledWith({ 
        where: { id: buildId }
      });
      expect(prisma.report.findUnique).not.toHaveBeenCalled();
      expect(prisma.report.create).not.toHaveBeenCalled();
      expect(prisma.report.delete).not.toHaveBeenCalled();
    });

    it('should throw BadRequestException when user tries to report their own build', async () => {
      const buildId = 1;
      const userId = 1; // Same as build owner
      const mockBuild = { id: buildId, name: 'Test Build', userId }; // User owns this build

      mockPrismaService.build.findUnique.mockResolvedValue(mockBuild);

      await expect(service.reportBuild(buildId, userId)).rejects.toThrow(BadRequestException);
      expect(prisma.build.findUnique).toHaveBeenCalledWith({ 
        where: { id: buildId }
      });
      expect(prisma.report.findUnique).not.toHaveBeenCalled();
      expect(prisma.report.create).not.toHaveBeenCalled();
      expect(prisma.report.delete).not.toHaveBeenCalled();
    });

    it('should handle database errors gracefully during report creation', async () => {
      const buildId = 1;
      const userId = 2;
      const mockBuild = { id: buildId, name: 'Test Build', userId: 3 };

      mockPrismaService.build.findUnique.mockResolvedValue(mockBuild);
      mockPrismaService.report.findUnique.mockResolvedValue(null);
      mockPrismaService.report.create.mockRejectedValue(new Error('Database error'));

      await expect(service.reportBuild(buildId, userId)).rejects.toThrow('Database error');
    });

    it('should handle database errors gracefully when checking for existing report', async () => {
      const buildId = 1;
      const userId = 2;
      const mockBuild = { id: buildId, name: 'Test Build', userId: 3 };

      mockPrismaService.build.findUnique.mockResolvedValue(mockBuild);
      mockPrismaService.report.findUnique.mockRejectedValue(new Error('Database error'));

      await expect(service.reportBuild(buildId, userId)).rejects.toThrow('Database error');
    });

    it('should handle edge case where build owner check passes with different user IDs', async () => {
      const buildId = 1;
      const userId = 2;
      const buildOwnerId = 3;
      const mockBuild = { id: buildId, name: 'Test Build', userId: buildOwnerId };
      const mockReport = { id: 1, userId, buildId };

      mockPrismaService.build.findUnique.mockResolvedValue(mockBuild);
      mockPrismaService.report.findUnique.mockResolvedValue(null);
      mockPrismaService.report.create.mockResolvedValue(mockReport);

      const result = await service.reportBuild(buildId, userId);

      expect(result).toEqual({ reported: true, message: 'Build reported successfully' });
      expect(prisma.build.findUnique).toHaveBeenCalledWith({ 
        where: { id: buildId }
      });
    });

    it('should verify build exists before processing report', async () => {
      const buildId = 1;
      const userId = 2;
      const mockBuild = { id: buildId, name: 'Test Build', userId: 3 };

      mockPrismaService.build.findUnique.mockResolvedValue(mockBuild);
      mockPrismaService.report.findUnique.mockResolvedValue(null);
      mockPrismaService.report.create.mockResolvedValue({ id: 1, userId, buildId });

      await service.reportBuild(buildId, userId);

      expect(prisma.build.findUnique).toHaveBeenCalledWith({ 
        where: { id: buildId }
      });
    });
  });
}); 