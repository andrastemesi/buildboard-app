import { Test, TestingModule } from '@nestjs/testing';
import { KeycapsService } from './keycaps.service';
import { PrismaService } from '../prisma/prisma.service';
import { DeepMockProxy, mockDeep } from 'jest-mock-extended';

describe('KeycapsService', () => {
  let service: KeycapsService;
  let prisma: DeepMockProxy<PrismaService>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        KeycapsService,
        {
          provide: PrismaService,
          useValue: mockDeep<PrismaService>(),
        },
      ],
    }).compile();

    service = module.get<KeycapsService>(KeycapsService);
    prisma = module.get(PrismaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of keycaps', async () => {
      const mockKeycaps = [
        {
          id: 1,
          name: 'Test Keycap',
          manufacturer: 'Test-Make',
          profile: 'Cherry',
          material: 'ABS',
          builds: [],
        },
      ];
      prisma.keycaps.findMany.mockResolvedValue(mockKeycaps);

      const result = await service.findAll({});
      expect(result).toEqual(mockKeycaps);
      expect(prisma.keycaps.findMany).toHaveBeenCalledWith({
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
      prisma.keycaps.findMany.mockResolvedValue([]);
      await service.findAll({ skip: 10, limit: 20 });
      expect(prisma.keycaps.findMany).toHaveBeenCalledWith(
        expect.objectContaining({
          skip: 10,
          take: 20,
        }),
      );
    });

    it('should handle search parameter', async () => {
      prisma.keycaps.findMany.mockResolvedValue([]);
      await service.findAll({ search: 'GMK' });
      expect(prisma.keycaps.findMany).toHaveBeenCalledWith(
        expect.objectContaining({
          where: {
            name: {
              startsWith: 'GMK',
              mode: 'insensitive',
            },
          },
        }),
      );
    });
  });
});
