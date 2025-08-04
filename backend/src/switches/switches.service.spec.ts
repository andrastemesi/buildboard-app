import { Test, TestingModule } from '@nestjs/testing';
import { SwitchesService } from './switches.service';
import { PrismaService } from '../prisma/prisma.service';
import { DeepMockProxy, mockDeep } from 'jest-mock-extended';

describe('SwitchesService', () => {
  let service: SwitchesService;
  let prisma: DeepMockProxy<PrismaService>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        SwitchesService,
        {
          provide: PrismaService,
          useValue: mockDeep<PrismaService>(),
        },
      ],
    }).compile();

    service = module.get<SwitchesService>(SwitchesService);
    prisma = module.get(PrismaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of switches', async () => {
      const mockSwitches = [
        {
          id: 1,
          name: 'Test Switch',
          manufacturer: 'Test-Make',
          type: 'Linear',
          builds: [],
        },
      ];
      prisma.switches.findMany.mockResolvedValue(mockSwitches);

      const result = await service.findAll({});
      expect(result).toEqual(mockSwitches);
      expect(prisma.switches.findMany).toHaveBeenCalledWith({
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
      prisma.switches.findMany.mockResolvedValue([]);
      await service.findAll({ skip: 10, limit: 20 });
      expect(prisma.switches.findMany).toHaveBeenCalledWith(
        expect.objectContaining({
          skip: 10,
          take: 20,
        }),
      );
    });

    it('should handle search parameter', async () => {
      prisma.switches.findMany.mockResolvedValue([]);
      await service.findAll({ search: 'Gateron' });
      expect(prisma.switches.findMany).toHaveBeenCalledWith(
        expect.objectContaining({
          where: {
            name: {
              startsWith: 'Gateron',
              mode: 'insensitive',
            },
          },
        }),
      );
    });
  });
});
