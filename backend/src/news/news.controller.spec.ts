import { Test, TestingModule } from '@nestjs/testing';
import { NewsController } from './news.controller';
import { NewsService } from './news.service';

describe('NewsController', () => {
  let controller: NewsController;
  let newsService: NewsService;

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

  const mockScores = {
    1: { createdDate: new Date('2025-01-15') },
    2: { createdDate: new Date('2025-01-10') }
  };

  const mockNewsService = {
    findAll: jest.fn(),
    getScores: jest.fn(),
    findOne: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [NewsController],
      providers: [
        {
          provide: NewsService,
          useValue: mockNewsService,
        },
      ],
    }).compile();

    controller = module.get<NewsController>(NewsController);
    newsService = module.get<NewsService>(NewsService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should return news items for authenticated user', async () => {
      const mockRequest = { user: { userId: 123 } };
      mockNewsService.findAll.mockResolvedValue(mockNewsItems);

      const result = await controller.findAll(mockRequest);

      expect(result).toEqual({ news: mockNewsItems });
      expect(mockNewsService.findAll).toHaveBeenCalledWith(123);
    });

    it('should return news items for unauthenticated user', async () => {
      const mockRequest = {};
      mockNewsService.findAll.mockResolvedValue(mockNewsItems);

      const result = await controller.findAll(mockRequest);

      expect(result).toEqual({ news: mockNewsItems });
      expect(mockNewsService.findAll).toHaveBeenCalledWith(undefined);
    });

    it('should handle empty news results', async () => {
      const mockRequest = { user: { userId: 123 } };
      mockNewsService.findAll.mockResolvedValue([]);

      const result = await controller.findAll(mockRequest);

      expect(result).toEqual({ news: [] });
      expect(mockNewsService.findAll).toHaveBeenCalledWith(123);
    });

    it('should handle service errors', async () => {
      const mockRequest = { user: { userId: 123 } };
      const error = new Error('Database error');
      mockNewsService.findAll.mockRejectedValue(error);

      await expect(controller.findAll(mockRequest)).rejects.toThrow('Database error');
      expect(mockNewsService.findAll).toHaveBeenCalledWith(123);
    });
  });

  describe('getScores', () => {
    it('should return scores for authenticated user', async () => {
      const mockRequest = { user: { userId: 123 } };
      mockNewsService.getScores.mockResolvedValue(mockScores);

      const result = await controller.getScores(mockRequest);

      expect(result).toEqual({ scores: mockScores });
      expect(mockNewsService.getScores).toHaveBeenCalledWith(123);
    });

    it('should return scores for unauthenticated user', async () => {
      const mockRequest = {};
      mockNewsService.getScores.mockResolvedValue(mockScores);

      const result = await controller.getScores(mockRequest);

      expect(result).toEqual({ scores: mockScores });
      expect(mockNewsService.getScores).toHaveBeenCalledWith(undefined);
    });

    it('should handle empty scores', async () => {
      const mockRequest = { user: { userId: 123 } };
      mockNewsService.getScores.mockResolvedValue({});

      const result = await controller.getScores(mockRequest);

      expect(result).toEqual({ scores: {} });
      expect(mockNewsService.getScores).toHaveBeenCalledWith(123);
    });

    it('should handle service errors', async () => {
      const mockRequest = { user: { userId: 123 } };
      const error = new Error('Database error');
      mockNewsService.getScores.mockRejectedValue(error);

      await expect(controller.getScores(mockRequest)).rejects.toThrow('Database error');
      expect(mockNewsService.getScores).toHaveBeenCalledWith(123);
    });
  });
}); 