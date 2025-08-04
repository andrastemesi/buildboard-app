import { Test, TestingModule } from '@nestjs/testing';
import { PlatesService } from './plates.service';
import { PrismaService } from '../prisma/prisma.service';
import { DeepMockProxy, mockDeep } from 'jest-mock-extended';

describe('PlatesService', () => {
  let service: PlatesService;
  let prisma: DeepMockProxy<PrismaService>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PlatesService,
        {
          provide: PrismaService,
          useValue: mockDeep<PrismaService>(),
        },
      ],
    }).compile();

    service = module.get<PlatesService>(PlatesService);
    prisma = module.get(PrismaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of plates', async () => {
      const mockPlates = [
        {
          id: 1,
          name: 'Test Plate',
          manufacturer: 'Test-Make',
          material: 'Aluminum',
          builds: [],
        },
      ];
      prisma.plate.findMany.mockResolvedValue(mockPlates);

      const result = await service.findAll({});
      expect(result).toEqual(mockPlates);
      expect(prisma.plate.findMany).toHaveBeenCalledWith({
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
      prisma.plate.findMany.mockResolvedValue([]);
      await service.findAll({ skip: 10, limit: 20 });
      expect(prisma.plate.findMany).toHaveBeenCalledWith(
        expect.objectContaining({
          skip: 10,
          take: 20,
        }),
      );
    });

    it('should handle search parameter', async () => {
      prisma.plate.findMany.mockResolvedValue([]);
      await service.findAll({ search: 'Tofu' });
      expect(prisma.plate.findMany).toHaveBeenCalledWith(
        expect.objectContaining({
          where: {
            name: {
              startsWith: 'Tofu',
              mode: 'insensitive',
            },
          },
        }),
      );
    });
  });
});
