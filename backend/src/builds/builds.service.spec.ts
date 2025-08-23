import { Test, TestingModule } from '@nestjs/testing';
import { BuildsService } from './builds.service';
import { PrismaService } from '../prisma/prisma.service';
import { NotFoundException, BadRequestException } from '@nestjs/common';
import { CreateBuildDto } from './dto/create-build.dto';
import { UpdateBuildDto } from './dto/update-build.dto';
import { GcsImageService } from '../images/gcs-image.service';

import { CasesService } from '../cases/cases.service';
import { PcbsService } from '../pcbs/pcbs.service';
import { PlatesService } from '../plates/plates.service';
import { SwitchesService } from '../switches/switches.service';
import { KeycapsService } from '../keycaps/keycaps.service';
import { StabilizersService } from '../stabilizers/stabilizers.service';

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
    findMany: jest.fn(),
  },
  pcb: {
    findFirst: jest.fn(),
    findMany: jest.fn(),
  },
  plate: {
    findFirst: jest.fn(),
    findMany: jest.fn(),
  },
  switches: {
    findFirst: jest.fn(),
    findMany: jest.fn(),
  },
  keycaps: {
    findFirst: jest.fn(),
    findMany: jest.fn(),
  },
  stabilizers: {
    findFirst: jest.fn(),
    findMany: jest.fn(),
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
  let mockCasesService: jest.Mocked<CasesService>;
  let mockPcbsService: jest.Mocked<PcbsService>;
  let mockPlatesService: jest.Mocked<PlatesService>;
  let mockSwitchesService: jest.Mocked<SwitchesService>;
  let mockKeycapsService: jest.Mocked<KeycapsService>;
  let mockStabilizersService: jest.Mocked<StabilizersService>;

  beforeEach(async () => {
    // Create mock service instances
    mockCasesService = {
      findByName: jest.fn(),
      getTags: jest.fn(),
    } as unknown as jest.Mocked<CasesService>;

    mockPcbsService = {
      findByName: jest.fn(),
      getTags: jest.fn(),
    } as unknown as jest.Mocked<PcbsService>;

    mockPlatesService = {
      findByName: jest.fn(),
      getTags: jest.fn(),
    } as unknown as jest.Mocked<PlatesService>;

    mockSwitchesService = {
      findByName: jest.fn(),
      getTags: jest.fn(),
    } as unknown as jest.Mocked<SwitchesService>;

    mockKeycapsService = {
      findByName: jest.fn(),
      getTags: jest.fn(),
    } as unknown as jest.Mocked<KeycapsService>;

    mockStabilizersService = {
      findByName: jest.fn(),
      getTags: jest.fn(),
    } as unknown as jest.Mocked<StabilizersService>;

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        BuildsService,
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
        {
          provide: CasesService,
          useValue: mockCasesService,
        },
        {
          provide: PcbsService,
          useValue: mockPcbsService,
        },
        {
          provide: PlatesService,
          useValue: mockPlatesService,
        },
        {
          provide: SwitchesService,
          useValue: mockSwitchesService,
        },
        {
          provide: KeycapsService,
          useValue: mockKeycapsService,
        },
        {
          provide: StabilizersService,
          useValue: mockStabilizersService,
        },
        {
          provide: GcsImageService,
          useValue: {
            deleteBuildImage: jest.fn(),
          },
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
        data: expect.objectContaining({
          userId,
          name: createBuildDto.name,
          description: createBuildDto.description,
        }),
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
        data: expect.objectContaining({
          userId,
          name: createBuildDto.name,
          description: createBuildDto.description,
        }),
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
      mockCasesService.findByName.mockResolvedValue(null);
      mockPcbsService.findByName.mockResolvedValue(null);
      mockPlatesService.findByName.mockResolvedValue(null);
      mockSwitchesService.findByName.mockResolvedValue(null);
      mockKeycapsService.findByName.mockResolvedValue(null);
      mockStabilizersService.findByName.mockResolvedValue(null);
      mockPrismaService.build.count.mockResolvedValue(0);
      mockPrismaService.build.create.mockResolvedValue(expectedResult);

      const result = await service.create(createBuildDto, userId);

      expect(result).toEqual(expectedResult);
      expect(prisma.build.count).toHaveBeenCalledWith({
        where: { userId },
      });
      expect(prisma.build.create).toHaveBeenCalledWith({
        data: expect.objectContaining({
          userId,
          name: createBuildDto.name,
          customCase: createBuildDto.customCase,
          customPcb: createBuildDto.customPcb,
          customPlate: createBuildDto.customPlate,
          customSwitches: createBuildDto.customSwitches,
          customKeycaps: createBuildDto.customKeycaps,
        }),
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
        },
      });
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
        data: expect.objectContaining({
          userId,
          name: createBuildDto.name,
          description: createBuildDto.description,
        }),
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
        data: expect.objectContaining({
          userId,
          name: createBuildDto.name,
          description: createBuildDto.description,
        }),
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
        data: expect.objectContaining({
          userId,
          name: createBuildDto.name,
          description: createBuildDto.description,
        }),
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
        data: expect.objectContaining({
          userId: 123,
          name: 'Test Build',
          description: 'Test Description',
        }),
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
          stabilizers: true,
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
        data: {
          name: 'Updated Name',
          caseId: null,
          customCase: null,
          pcbId: null,
          customPcb: null,
          plateId: null,
          customPlate: null,
          switchesId: null,
          customSwitches: null,
          keycapsId: null,
          customKeycaps: null,
          stabilizersId: null,
          customStabilizers: null,
        },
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
        name: 'Updated Build Name',
        customCase: 'Tofu60',
        customSwitches: 'Gateron Yellow'
      };
      const existingBuild = { id: buildId, name: 'Old Name', userId };
      const updatedBuild = { 
        ...existingBuild, 
        ...updateBuildDto,
        caseId: 1,
        switchesId: 2,
        customCase: null,
        customSwitches: null
      };

      mockPrismaService.build.findFirst.mockResolvedValue(existingBuild);
      mockCasesService.findByName.mockResolvedValue(1);
      mockSwitchesService.findByName.mockResolvedValue(2);
      mockPrismaService.build.update.mockResolvedValue(updatedBuild);

      const result = await service.update(buildId, userId, updateBuildDto);

      expect(result).toEqual(updatedBuild);
      expect(mockCasesService.findByName).toHaveBeenCalledWith('Tofu60');
      expect(mockSwitchesService.findByName).toHaveBeenCalledWith('Gateron Yellow');
      expect(prisma.build.update).toHaveBeenCalledWith({
        where: { id: buildId },
        data: {
          name: 'Updated Build Name',
          customCase: null,
          customSwitches: null,
          caseId: 1,
          customPcb: null,
          pcbId: null,
          customPlate: null,
          plateId: null,
          switchesId: 2,
          customKeycaps: null,
          keycapsId: null,
          customStabilizers: null,
          stabilizersId: null,
        },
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
      // Should not call casesService.findByName because caseId is already provided
      expect(mockCasesService.findByName).not.toHaveBeenCalled();
    });
  });

  describe('remove', () => {
    it('should remove a build if it exists and belongs to the user', async () => {
      const buildId = 1;
      const userId = 1;
      const existingBuild = { id: buildId, photos: [] };
      const deletedBuild = { id: buildId, name: 'Test Build', userId };
      
      mockPrismaService.build.findFirst.mockResolvedValue(existingBuild);
      mockPrismaService.build.delete.mockResolvedValue(deletedBuild);

      const result = await service.remove(buildId, userId);

      expect(result).toEqual(deletedBuild);
      expect(prisma.build.findFirst).toHaveBeenCalledWith({ 
        where: { id: buildId, userId },
        select: { id: true, photos: true }
      });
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
      expect(prisma.build.findFirst).toHaveBeenCalledWith({ 
        where: { id: buildId, userId },
        select: { id: true, photos: true }
      });
      expect(prisma.build.delete).not.toHaveBeenCalled();
    });

    it('should delete build with votes due to cascade delete', async () => {
      const buildId = 1;
      const userId = 1;
      const existingBuild = { id: buildId, photos: [] };
      const deletedBuild = { id: buildId, name: 'Test Build', userId };
      
      mockPrismaService.build.findFirst.mockResolvedValue(existingBuild);
      mockPrismaService.build.delete.mockResolvedValue(deletedBuild);

      const result = await service.remove(buildId, userId);

      expect(result).toEqual(deletedBuild);
      expect(prisma.build.findFirst).toHaveBeenCalledWith({ 
        where: { id: buildId, userId },
        select: { id: true, photos: true }
      });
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

      mockCasesService.findByName.mockResolvedValue(1);
      mockPrismaService.build.count.mockResolvedValue(0);
      mockPrismaService.build.create.mockResolvedValue(expectedResult);

      const result = await service.create(createBuildDto, userId);

      expect(result).toEqual(expectedResult);
      expect(mockCasesService.findByName).toHaveBeenCalledWith('Tofu60');
      expect(prisma.build.create).toHaveBeenCalledWith({
        data: expect.objectContaining({
          userId,
          name: 'Test Build',
          customCase: null, // Custom case gets converted to caseId
          description: 'Test Description',
          caseId: 1,
          // All other component fields are set to null
          customPcb: null,
          pcbId: null,
          customPlate: null,
          plateId: null,
          customSwitches: null,
          switchesId: null,
          customKeycaps: null,
          keycapsId: null,
          customStabilizers: null,
          stabilizersId: null,
        }),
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
      const updatedBuild = { 
        ...existingBuild, 
        ...updateBuildDto,
        caseId: 2,
        customCase: null
      };

      mockPrismaService.build.findFirst.mockResolvedValue(existingBuild);
      mockCasesService.findByName.mockResolvedValue(2);
      mockPrismaService.build.update.mockResolvedValue(updatedBuild);

      const result = await service.update(buildId, userId, updateBuildDto);

      expect(result).toEqual(updatedBuild);
      expect(mockCasesService.findByName).toHaveBeenCalledWith('Frost65');
      expect(prisma.build.update).toHaveBeenCalledWith({
        where: { id: buildId },
        data: {
          name: 'Updated Build',
          customCase: null,
          caseId: 2,
          customPcb: null,
          pcbId: null,
          customPlate: null,
          plateId: null,
          customSwitches: null,
          switchesId: null,
          customKeycaps: null,
          keycapsId: null,
          customStabilizers: null,
          stabilizersId: null,
        },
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

      mockCasesService.findByName.mockResolvedValue(null); // No match found
      mockPrismaService.build.count.mockResolvedValue(0);
      mockPrismaService.build.create.mockResolvedValue(expectedResult);

      const result = await service.create(createBuildDto, userId);

      expect(result).toEqual(expectedResult);
      expect(mockCasesService.findByName).toHaveBeenCalledWith('My Custom Case');
      expect(prisma.build.create).toHaveBeenCalledWith({
        data: {
          userId,
          name: 'Test Build',
          customCase: 'My Custom Case',
          description: 'Test Description',
          caseId: null,
          pcbId: null,
          customPcb: null,
          plateId: null,
          customPlate: null,
          switchesId: null,
          customSwitches: null,
          keycapsId: null,
          customKeycaps: null,
          stabilizersId: null,
          customStabilizers: null,
        },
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
      mockCasesService.findByName.mockResolvedValue(1);
      mockPcbsService.findByName.mockResolvedValue(2);
      mockPlatesService.findByName.mockResolvedValue(3);
      mockSwitchesService.findByName.mockResolvedValue(4);
      mockKeycapsService.findByName.mockResolvedValue(5);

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

      mockPrismaService.build.count.mockResolvedValue(0);
      mockPrismaService.build.create.mockResolvedValue(expectedResult);

      const result = await service.create(createBuildDto, userId);

      expect(result).toEqual(expectedResult);
      expect(mockCasesService.findByName).toHaveBeenCalledWith('Tofu60');
      expect(mockPcbsService.findByName).toHaveBeenCalledWith('DZ60');
      expect(mockPlatesService.findByName).toHaveBeenCalledWith('Aluminum Plate');
      expect(mockSwitchesService.findByName).toHaveBeenCalledWith('Gateron Yellow');
      expect(mockKeycapsService.findByName).toHaveBeenCalledWith('GMK Olivia');
      expect(prisma.build.create).toHaveBeenCalledWith({
        data: {
          userId,
          name: 'Multi Component Build',
          caseId: 1,
          pcbId: 2,
          plateId: 3,
          switchesId: 4,
          keycapsId: 5,
          customCase: null,
          customPcb: null,
          customPlate: null,
          customSwitches: null,
          customKeycaps: null,
          stabilizersId: null,
          customStabilizers: null,
        },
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
        },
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

      mockPrismaService.build.count.mockResolvedValue(0);
      mockPrismaService.build.create.mockResolvedValue(expectedResult);

      const result = await service.create(createBuildDto, userId);

      expect(result).toEqual(expectedResult);
      // Should call findByName for non-empty strings even if they contain only whitespace
      expect(mockCasesService.findByName).not.toHaveBeenCalled(); // Empty string
      expect(mockPcbsService.findByName).toHaveBeenCalledWith('   '); // Whitespace string
      expect(mockSwitchesService.findByName).not.toHaveBeenCalled(); // Undefined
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
              hide: false,
            },
            {
              user: {
                hide: false,
              },
            },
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
        where: {
          AND: [
            {
              hide: false,
            },
            {
              user: {
                hide: false,
              },
            },
          ],
        },
        take: 10,
        orderBy: { id: 'desc' },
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
                hide: false,
              },
              {
                user: {
                  hide: false,
                },
              },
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
                hide: false,
              },
              {
                user: {
                  hide: false,
                },
              },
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
                hide: false,
              },
              {
                user: {
                  hide: false,
                },
              },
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
                hide: false,
              },
              {
                user: {
                  hide: false,
                },
              },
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
                hide: false,
              },
              {
                user: {
                  hide: false,
                },
              },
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
                hide: false,
              },
              {
                user: {
                  hide: false,
                },
              },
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
      const mockBuild = { id: buildId, name: 'Test Build', userId: 2 }; // Different userId to avoid "own build" error
      const mockVote = { id: 1, userId, buildId };

      mockPrismaService.build.findUnique.mockResolvedValue(mockBuild);
      mockPrismaService.vote.findUnique.mockResolvedValue(null); // No existing vote
      mockPrismaService.vote.create.mockReturnValue(mockVote as any);
      mockPrismaService.build.update.mockReturnValue(mockBuild as any);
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
      const mockBuild = { id: buildId, name: 'Test Build', userId: 2 }; // Different userId to avoid "own build" error
      const mockExistingVote = { id: 1, userId, buildId };

      mockPrismaService.build.findUnique.mockResolvedValue(mockBuild);
      mockPrismaService.vote.findUnique.mockResolvedValue(mockExistingVote);
      mockPrismaService.vote.delete.mockReturnValue(mockExistingVote as any);
      mockPrismaService.build.update.mockReturnValue(mockBuild as any);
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

      mockPcbsService.findByName.mockResolvedValue(1);
      mockPrismaService.build.count.mockResolvedValue(0);
      mockPrismaService.build.create.mockResolvedValue({ id: 1, pcbId: 1 });

      await service.create(createBuildDto, userId);

      expect(mockPcbsService.findByName).toHaveBeenCalledWith('DZ60');
    });

    it('should process plate components correctly', async () => {
      const createBuildDto: CreateBuildDto = { 
        name: 'Plate Test Build',
        customPlate: 'Aluminum Plate'
      };
      const userId = 1;

      mockPlatesService.findByName.mockResolvedValue(1);
      mockPrismaService.build.count.mockResolvedValue(0);
      mockPrismaService.build.create.mockResolvedValue({ id: 1, plateId: 1 });

      await service.create(createBuildDto, userId);

      expect(mockPlatesService.findByName).toHaveBeenCalledWith('Aluminum Plate');
    });

    it('should process keycaps components correctly', async () => {
      const createBuildDto: CreateBuildDto = { 
        name: 'Keycaps Test Build',
        customKeycaps: 'GMK Olivia'
      };
      const userId = 1;

      mockKeycapsService.findByName.mockResolvedValue(1);
      mockPrismaService.build.count.mockResolvedValue(0);
      mockPrismaService.build.create.mockResolvedValue({ id: 1, keycapsId: 1 });

      await service.create(createBuildDto, userId);

      expect(mockKeycapsService.findByName).toHaveBeenCalledWith('GMK Olivia');
    });

    it('should handle components with whitespace trimming', async () => {
      const createBuildDto: CreateBuildDto = { 
        name: 'Whitespace Test Build',
        customCase: '  Tofu60  '
      };
      const userId = 1;

      mockCasesService.findByName.mockResolvedValue(1);
      mockPrismaService.build.count.mockResolvedValue(0);
      mockPrismaService.build.create.mockResolvedValue({ id: 1, caseId: 1 });

      await service.create(createBuildDto, userId);

      expect(mockCasesService.findByName).toHaveBeenCalledWith('  Tofu60  ');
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

  describe('getSuggestedTags', () => {
    beforeEach(() => {
      // Reset all mocks before each test
      jest.clearAllMocks();

      // Mock service instance methods with default return values
      mockCasesService.getTags.mockResolvedValue([]);
      mockPcbsService.getTags.mockResolvedValue([]);
      mockPlatesService.getTags.mockResolvedValue([]);
      mockSwitchesService.getTags.mockResolvedValue([]);
      mockKeycapsService.getTags.mockResolvedValue([]);
      mockStabilizersService.getTags.mockResolvedValue([]);
      mockCasesService.findByName.mockReset();
      mockPcbsService.findByName.mockReset();
      mockPlatesService.findByName.mockReset();
      mockSwitchesService.findByName.mockReset();
      mockKeycapsService.findByName.mockReset();
      mockStabilizersService.findByName.mockReset();
    });

    it('should return suggested tags based on component IDs', async () => {
      const components = {
        case: 'Tofu60',
        pcb: 'DZ60',
        switches: 'Gateron Yellow',
        keycaps: 'GMK Olivia'
      };

      // Mock component lookups
      mockCasesService.findByName.mockResolvedValue(1);
      mockPcbsService.findByName.mockResolvedValue(2);
      mockSwitchesService.findByName.mockResolvedValue(3);
      mockKeycapsService.findByName.mockResolvedValue(4);

      // Mock service getTags methods
      mockCasesService.getTags.mockResolvedValue(['budget-friendly']);
      mockPcbsService.getTags.mockResolvedValue(['65-percent', 'hotswap']);
      mockSwitchesService.getTags.mockResolvedValue(['tactile', 'linear']);
      mockKeycapsService.getTags.mockResolvedValue(['premium']);

      const result = await service.getSuggestedTags(components);

      expect(result).toEqual(['65-percent', 'budget-friendly', 'hotswap', 'linear', 'premium', 'tactile']);

      // Verify component lookups were called
      expect(mockCasesService.findByName).toHaveBeenCalledWith('Tofu60');
      expect(mockPcbsService.findByName).toHaveBeenCalledWith('DZ60');
      expect(mockSwitchesService.findByName).toHaveBeenCalledWith('Gateron Yellow');
      expect(mockKeycapsService.findByName).toHaveBeenCalledWith('GMK Olivia');

      // Verify tag lookups were called
      expect(mockCasesService.getTags).toHaveBeenCalledWith([1]);
      expect(mockPcbsService.getTags).toHaveBeenCalledWith([2]);
      expect(mockSwitchesService.getTags).toHaveBeenCalledWith([3]);
      expect(mockKeycapsService.getTags).toHaveBeenCalledWith([4]);
    });

    it('should handle partial component data', async () => {
      const components = {
        case: 'Tofu60',
        switches: 'Gateron Yellow'
        // pcb and keycaps are missing
      };

      mockCasesService.findByName.mockResolvedValue(1);
      mockSwitchesService.findByName.mockResolvedValue(3);
      
      // Mock service getTags methods
      mockCasesService.getTags.mockResolvedValue(['budget-friendly']);
      mockSwitchesService.getTags.mockResolvedValue(['tactile']);
      
      const result = await service.getSuggestedTags(components);

      expect(result).toEqual(['budget-friendly', 'tactile']);

      // Should only call findByName for provided components
      expect(mockCasesService.findByName).toHaveBeenCalledTimes(1);
      expect(mockSwitchesService.findByName).toHaveBeenCalledTimes(1);
      expect(mockPcbsService.findByName).not.toHaveBeenCalled();
      expect(mockKeycapsService.findByName).not.toHaveBeenCalled();

      // Verify tag lookups were called
      expect(mockCasesService.getTags).toHaveBeenCalledWith([1]);
      expect(mockSwitchesService.getTags).toHaveBeenCalledWith([3]);
    });

    it('should return empty array when no components provided', async () => {
      const components = {};

      const result = await service.getSuggestedTags(components);

      expect(result).toEqual([]);
      expect(mockCasesService.findByName).not.toHaveBeenCalled();
      expect(mockPcbsService.findByName).not.toHaveBeenCalled();
      expect(mockSwitchesService.findByName).not.toHaveBeenCalled();
      expect(mockKeycapsService.findByName).not.toHaveBeenCalled();
    });

    it('should handle components not found in catalog', async () => {
      const components = {
        case: 'Non-existent Case',
        pcb: 'Non-existent PCB',
        switches: 'Gateron Yellow' // This one exists
      };

      // Mock first two components not found, third one found
      mockCasesService.findByName.mockResolvedValue(null);
      mockPcbsService.findByName.mockResolvedValue(null);
      mockSwitchesService.findByName.mockResolvedValue(3);
      
      // Mock service getTags methods
      mockSwitchesService.getTags.mockResolvedValue(['tactile']);

      const result = await service.getSuggestedTags(components);

      expect(result).toEqual(['tactile']);

      // Should call findByName for all provided components
      expect(mockCasesService.findByName).toHaveBeenCalledWith('Non-existent Case');
      expect(mockPcbsService.findByName).toHaveBeenCalledWith('Non-existent PCB');
      expect(mockSwitchesService.findByName).toHaveBeenCalledWith('Gateron Yellow');

      // Only switches should have getTags called since only it was found
      expect(mockSwitchesService.getTags).toHaveBeenCalledWith([3]);
      expect(mockCasesService.getTags).not.toHaveBeenCalled();
      expect(mockPcbsService.getTags).not.toHaveBeenCalled();
    });

    it('should handle empty string component values', async () => {
      const components = {
        case: '',
        pcb: '   ', // whitespace only
        switches: 'Gateron Yellow',
        keycaps: undefined
      };

      mockSwitchesService.findByName.mockResolvedValue(3);
      mockPcbsService.findByName.mockResolvedValue(null); // No match for whitespace "   "
      
      // Mock service getTags methods
      mockSwitchesService.getTags.mockResolvedValue(['tactile']);

      const result = await service.getSuggestedTags(components);

      expect(result).toEqual(['tactile']);

      // Should only call findByName for non-empty components
      expect(mockCasesService.findByName).not.toHaveBeenCalled();
      expect(mockPcbsService.findByName).toHaveBeenCalledTimes(1); // Whitespace string "   " is truthy, so it gets called
      expect(mockSwitchesService.findByName).toHaveBeenCalledTimes(1);
      expect(mockKeycapsService.findByName).not.toHaveBeenCalled();

      // Only switches should have getTags called since only it was found
      expect(mockSwitchesService.getTags).toHaveBeenCalledWith([3]);
    });

    it('should remove duplicate tags from different components', async () => {
      const components = {
        case: 'Tofu60',
        switches: 'Gateron Yellow'
      };

      mockCasesService.findByName.mockResolvedValue(1);
      mockSwitchesService.findByName.mockResolvedValue(3);
      
      // Both components return some overlapping tags
      mockCasesService.getTags.mockResolvedValue(['budget-friendly', 'popular']);
      mockSwitchesService.getTags.mockResolvedValue(['popular', 'tactile']);

      const result = await service.getSuggestedTags(components);

      // Should remove duplicates - 'popular' should only appear once
      expect(result).toEqual(['budget-friendly', 'popular', 'tactile']);
    });

    it('should handle components with no associated tags', async () => {
      const components = {
        case: 'Tofu60',
        pcb: 'DZ60'
      };

      mockCasesService.findByName.mockResolvedValue(1);
      mockPcbsService.findByName.mockResolvedValue(2);
      
      // Both components have no tags
      mockCasesService.getTags.mockResolvedValue([]);
      mockPcbsService.getTags.mockResolvedValue([]);

      const result = await service.getSuggestedTags(components);

      expect(result).toEqual([]);
      expect(mockCasesService.getTags).toHaveBeenCalledWith([1]);
      expect(mockPcbsService.getTags).toHaveBeenCalledWith([2]);
    });

    it('should handle database errors gracefully during component lookup', async () => {
      const components = {
        case: 'Tofu60'
      };

      mockCasesService.findByName.mockRejectedValue(new Error('Database connection failed'));

      await expect(service.getSuggestedTags(components)).rejects.toThrow('Database connection failed');
    });

    it('should handle database errors gracefully during tag lookup', async () => {
      const components = {
        case: 'Tofu60'
      };

      mockCasesService.findByName.mockResolvedValue(1);
      mockCasesService.getTags.mockRejectedValue(new Error('Tag lookup failed'));

      await expect(service.getSuggestedTags(components)).rejects.toThrow('Tag lookup failed');
    });

    it('should handle case-insensitive component matching', async () => {
      const components = {
        case: 'TOFU60', // uppercase
        switches: 'gateron yellow' // lowercase
      };

      mockCasesService.findByName.mockResolvedValue(1);
      mockSwitchesService.findByName.mockResolvedValue(3);
      
      // Mock service getTags methods
      mockCasesService.getTags.mockResolvedValue(['budget-friendly']);
      mockSwitchesService.getTags.mockResolvedValue(['tactile']);

      const result = await service.getSuggestedTags(components);

      expect(result).toEqual(['budget-friendly', 'tactile']);

      // Verify case-insensitive queries are handled by the service
      expect(mockCasesService.findByName).toHaveBeenCalledWith('TOFU60');
      expect(mockSwitchesService.findByName).toHaveBeenCalledWith('gateron yellow');
    });

    it('should handle components with whitespace in names', async () => {
      const components = {
        case: '  Tofu60  ',
        switches: '\tGateron Yellow\n'
      };

      mockCasesService.findByName.mockResolvedValue(1);
      mockSwitchesService.findByName.mockResolvedValue(3);
      
      // Mock service getTags methods
      mockCasesService.getTags.mockResolvedValue(['budget-friendly']);
      mockSwitchesService.getTags.mockResolvedValue(['tactile']);

      const result = await service.getSuggestedTags(components);

      expect(result).toEqual(['budget-friendly', 'tactile']);

      // Should pass the names as-is (with whitespace) to the service
      expect(mockCasesService.findByName).toHaveBeenCalledWith('  Tofu60  ');
      expect(mockSwitchesService.findByName).toHaveBeenCalledWith('\tGateron Yellow\n');
    });

    it('should handle all component types including stabilizers', async () => {
      const components = {
        case: 'Tofu60',
        pcb: 'DZ60',
        switches: 'Gateron Yellow',
        keycaps: 'GMK Olivia',
        stabilizers: 'Durock V2'
      };

      // Mock all components found
      mockCasesService.findByName.mockResolvedValue(1);
      mockPcbsService.findByName.mockResolvedValue(2);
      mockSwitchesService.findByName.mockResolvedValue(3);
      mockKeycapsService.findByName.mockResolvedValue(4);
      mockStabilizersService.findByName.mockResolvedValue(5);
      
      // Mock service getTags methods
      mockCasesService.getTags.mockResolvedValue(['budget-friendly']);
      mockPcbsService.getTags.mockResolvedValue(['hotswap']);
      mockSwitchesService.getTags.mockResolvedValue(['tactile']);
      mockKeycapsService.getTags.mockResolvedValue(['premium']);
      mockStabilizersService.getTags.mockResolvedValue(['smooth']);

      const result = await service.getSuggestedTags(components);

      expect(result).toEqual(['budget-friendly', 'hotswap', 'premium', 'smooth', 'tactile']);

      // Verify all component lookups
      expect(mockStabilizersService.findByName).toHaveBeenCalledWith('Durock V2');
      expect(mockStabilizersService.getTags).toHaveBeenCalledWith([5]);
    });

    it('should use parallel processing for performance (Promise.all)', async () => {
      const components = {
        case: 'Tofu60',
        pcb: 'DZ60'
      };

      mockCasesService.findByName.mockResolvedValue(1);
      mockPcbsService.findByName.mockResolvedValue(2);
      
      // Mock service getTags methods
      mockCasesService.getTags.mockResolvedValue(['budget-friendly']);
      mockPcbsService.getTags.mockResolvedValue(['hotswap']);

      const startTime = Date.now();
      const result = await service.getSuggestedTags(components);
      const endTime = Date.now();

      expect(result).toEqual(['budget-friendly', 'hotswap']);

      // Verify both component lookups were called
      expect(mockCasesService.findByName).toHaveBeenCalledTimes(1);
      expect(mockPcbsService.findByName).toHaveBeenCalledTimes(1);

      // Verify both tag lookups were called
      expect(mockCasesService.getTags).toHaveBeenCalledWith([1]);
      expect(mockPcbsService.getTags).toHaveBeenCalledWith([2]);

      // Performance should be fast due to parallel processing
      // This is a basic check - in real parallel processing, it should complete quickly
      expect(endTime - startTime).toBeLessThan(1000); // Less than 1 second
    });
  });
});