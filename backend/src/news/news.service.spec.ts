import { Test, TestingModule } from '@nestjs/testing';
import { NewsService } from './news.service';
import { PrismaService } from '../prisma/prisma.service';

describe('NewsService', () => {
  let service: NewsService;
  let prismaService: PrismaService;

  const mockNewsItems = [
    {
      id: 1,
      title: 'Test Keyboard',
      link: 'https://example.com/test-keyboard',
      createdDate: new Date('2025-01-15'),
      productType: 'Keyboard',
      description: 'A test keyboard description',
      price: '$150',
      groupBuyStartDate: new Date('2025-02-01'),
      details: [
        { key: 'Layout', value: '65%' },
        { key: 'Material', value: 'Aluminum' }
      ]
    },
    {
      id: 2,
      title: 'Test Keycaps',
      link: 'https://example.com/test-keycaps',
      createdDate: new Date('2025-01-10'),
      productType: 'Keycaps',
      description: 'A test keycap set description',
      price: 'TBD',
      groupBuyStartDate: null,
      details: [
        { key: 'Material', value: 'PBT' }
      ]
    }
  ];

  const mockPrismaService = {
    newsItem: {
      findMany: jest.fn(),
      findUnique: jest.fn(),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        NewsService,
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
      ],
    }).compile();

    service = module.get<NewsService>(NewsService);
    prismaService = module.get<PrismaService>(PrismaService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return all news items ordered by createdDate desc', async () => {
      mockPrismaService.newsItem.findMany.mockResolvedValue(mockNewsItems);

      const result = await service.findAll();

      expect(result).toEqual(mockNewsItems);
      expect(mockPrismaService.newsItem.findMany).toHaveBeenCalledWith({
        select: {
          id: true,
          title: true,
          link: true,
          createdDate: true,
          productType: true,
          description: true,
          price: true,
          groupBuyStartDate: true,
          details: true
        },
        orderBy: { createdDate: 'desc' }
      });
    });

    it('should handle empty results', async () => {
      mockPrismaService.newsItem.findMany.mockResolvedValue([]);

      const result = await service.findAll();

      expect(result).toEqual([]);
      expect(mockPrismaService.newsItem.findMany).toHaveBeenCalled();
    });

    it('should work with userId parameter', async () => {
      mockPrismaService.newsItem.findMany.mockResolvedValue(mockNewsItems);

      const result = await service.findAll(123);

      expect(result).toEqual(mockNewsItems);
      expect(mockPrismaService.newsItem.findMany).toHaveBeenCalled();
    });
  });

  describe('getScores', () => {
    it('should return scores object with news item dates', async () => {
      const mockScoreData = [
        { id: 1, createdDate: new Date('2025-01-15') },
        { id: 2, createdDate: new Date('2025-01-10') }
      ];

      mockPrismaService.newsItem.findMany.mockResolvedValue(mockScoreData);

      const result = await service.getScores();

      expect(result).toEqual({
        1: { createdDate: new Date('2025-01-15') },
        2: { createdDate: new Date('2025-01-10') }
      });
      expect(mockPrismaService.newsItem.findMany).toHaveBeenCalledWith({
        select: {
          id: true,
          createdDate: true
        }
      });
    });

    it('should handle empty scores', async () => {
      mockPrismaService.newsItem.findMany.mockResolvedValue([]);

      const result = await service.getScores();

      expect(result).toEqual({});
    });

    it('should work with userId parameter', async () => {
      mockPrismaService.newsItem.findMany.mockResolvedValue([]);

      const result = await service.getScores(123);

      expect(result).toEqual({});
      expect(mockPrismaService.newsItem.findMany).toHaveBeenCalled();
    });
  });

  describe('findOne', () => {
    it('should return a single news item by id', async () => {
      const mockNewsItem = mockNewsItems[0];
      mockPrismaService.newsItem.findUnique.mockResolvedValue(mockNewsItem);

      const result = await service.findOne(1);

      expect(result).toEqual(mockNewsItem);
      expect(mockPrismaService.newsItem.findUnique).toHaveBeenCalledWith({
        where: { id: 1 },
        select: {
          id: true,
          title: true,
          link: true,
          createdDate: true,
          productType: true,
          description: true,
          price: true,
          groupBuyStartDate: true,
          details: true
        }
      });
    });

    it('should return null if news item not found', async () => {
      mockPrismaService.newsItem.findUnique.mockResolvedValue(null);

      const result = await service.findOne(999);

      expect(result).toBeNull();
      expect(mockPrismaService.newsItem.findUnique).toHaveBeenCalledWith({
        where: { id: 999 },
        select: {
          id: true,
          title: true,
          link: true,
          createdDate: true,
          productType: true,
          description: true,
          price: true,
          groupBuyStartDate: true,
          details: true
        }
      });
    });
  });
}); 