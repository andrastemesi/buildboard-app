import { Test, TestingModule } from '@nestjs/testing';
import { CasesService } from './cases.service';
import { PrismaService } from '../prisma/prisma.service';
import { DeepMockProxy, mockDeep } from 'jest-mock-extended';

describe('CasesService', () => {
  let service: CasesService;
  let prisma: DeepMockProxy<PrismaService>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CasesService,
        {
          provide: PrismaService,
          useValue: mockDeep<PrismaService>(),
        },
      ],
    }).compile();

    service = module.get<CasesService>(CasesService);
    prisma = module.get(PrismaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of cases', async () => {
      const mockCases = [
        {
          id: 1,
          name: 'Test Case',
          manufacturer: 'Test-Make',
          material: 'Aluminum',
          color: 'Black',
          builds: [],
        },
      ];
      prisma.case.findMany.mockResolvedValue(mockCases);

      const result = await service.findAll({});
      expect(result).toEqual(mockCases);
      expect(prisma.case.findMany).toHaveBeenCalledWith({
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
      prisma.case.findMany.mockResolvedValue([]);
      await service.findAll({ skip: 10, limit: 20 });
      expect(prisma.case.findMany).toHaveBeenCalledWith(
        expect.objectContaining({
          skip: 10,
          take: 20,
        }),
      );
    });

    it('should handle search parameter', async () => {
      prisma.case.findMany.mockResolvedValue([]);
      await service.findAll({ search: 'Tofu' });
      expect(prisma.case.findMany).toHaveBeenCalledWith(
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
