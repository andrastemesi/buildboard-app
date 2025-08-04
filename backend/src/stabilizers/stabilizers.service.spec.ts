import { Test, TestingModule } from '@nestjs/testing';
import { StabilizersService } from './stabilizers.service';
import { PrismaService } from '../prisma/prisma.service';
import { DeepMockProxy, mockDeep } from 'jest-mock-extended';

describe('StabilizersService', () => {
  let service: StabilizersService;
  let prisma: DeepMockProxy<PrismaService>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        StabilizersService,
        {
          provide: PrismaService,
          useValue: mockDeep<PrismaService>(),
        },
      ],
    }).compile();

    service = module.get<StabilizersService>(StabilizersService);
    prisma = module.get(PrismaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of stabilizers', async () => {
      const mockStabilizers = [
        {
          id: 1,
          name: 'Test Stabilizer',
          manufacturer: 'Test-Make',
          type: 'Screw-in',
          builds: [],
        },
      ];
      prisma.stabilizers.findMany.mockResolvedValue(mockStabilizers);

      const result = await service.findAll({});
      expect(result).toEqual(mockStabilizers);
      expect(prisma.stabilizers.findMany).toHaveBeenCalledWith({
        skip: undefined,
        take: undefined,
        where: {
          name: {
            startsWith: undefined,
            mode: 'insensitive',
          },
        },
      });
    });

    it('should handle pagination parameters', async () => {
      prisma.stabilizers.findMany.mockResolvedValue([]);
      await service.findAll({ skip: 10, limit: 20 });
      expect(prisma.stabilizers.findMany).toHaveBeenCalledWith(
        expect.objectContaining({
          skip: 10,
          take: 20,
        }),
      );
    });

    it('should handle search parameter', async () => {
      prisma.stabilizers.findMany.mockResolvedValue([]);
      await service.findAll({ search: 'Durock' });
      expect(prisma.stabilizers.findMany).toHaveBeenCalledWith(
        expect.objectContaining({
          where: {
            name: {
              startsWith: 'Durock',
              mode: 'insensitive',
            },
          },
        }),
      );
    });
  });
});
