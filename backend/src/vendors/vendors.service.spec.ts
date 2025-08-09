import { Test, TestingModule } from '@nestjs/testing';
import { VendorsService } from './vendors.service';
import { PrismaService } from '../prisma/prisma.service';

describe('VendorsService', () => {
  let service: VendorsService;
  let prisma: PrismaService;

  const mockPrisma = {
    vendor: {
      findMany: jest.fn(),
      findUnique: jest.fn(),
      update: jest.fn(),
    },
    review: {
      upsert: jest.fn(),
      deleteMany: jest.fn(),
      aggregate: jest.fn(),
    },
    $transaction: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        VendorsService,
        {
          provide: PrismaService,
          useValue: mockPrisma,
        },
      ],
    }).compile();

    service = module.get<VendorsService>(VendorsService);
    prisma = module.get<PrismaService>(PrismaService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('findAll', () => {
    it('should return vendors without user ratings when no userId provided', async () => {
      const mockVendors = [
        {
          id: 1,
          name: 'NovelKeys',
          website: 'novelkeys.com',
          location: 'United States',
          description: 'Premium keyboards',
          averageRating: 4.8,
          reviewCount: 100,
          reviews: false,
        },
      ];

      mockPrisma.vendor.findMany.mockResolvedValue(mockVendors);

      const result = await service.findAll();

      expect(mockPrisma.vendor.findMany).toHaveBeenCalledWith({
        select: {
          id: true,
          name: true,
          website: true,
          location: true,
          description: true,
          averageRating: true,
          reviewCount: true,
          reviews: false,
        },
        orderBy: { name: 'asc' },
      });

      expect(result).toEqual([
        {
          id: 1,
          name: 'NovelKeys',
          website: 'novelkeys.com',
          location: 'United States',
          description: 'Premium keyboards',
          averageRating: 4.8,
          reviewCount: 100,
          userRating: null,
        },
      ]);
    });

    it('should return vendors with user ratings when userId provided', async () => {
      const mockVendors = [
        {
          id: 1,
          name: 'NovelKeys',
          website: 'novelkeys.com',
          location: 'United States',
          description: 'Premium keyboards',
          averageRating: 4.8,
          reviewCount: 100,
          reviews: [{ rating: 5 }],
        },
      ];

      mockPrisma.vendor.findMany.mockResolvedValue(mockVendors);

      const result = await service.findAll(123);

      expect(mockPrisma.vendor.findMany).toHaveBeenCalledWith({
        select: {
          id: true,
          name: true,
          website: true,
          location: true,
          description: true,
          averageRating: true,
          reviewCount: true,
          reviews: {
            where: { userId: 123 },
            select: { rating: true },
          },
        },
        orderBy: { name: 'asc' },
      });

      expect(result).toEqual([
        {
          id: 1,
          name: 'NovelKeys',
          website: 'novelkeys.com',
          location: 'United States',
          description: 'Premium keyboards',
          averageRating: 4.8,
          reviewCount: 100,
          userRating: 5,
        },
      ]);
    });
  });

  describe('getScores', () => {
    it('should return score data for all vendors', async () => {
      const mockVendors = [
        {
          id: 1,
          averageRating: 4.8,
          reviewCount: 100,
          reviews: [{ rating: 5 }],
        },
        {
          id: 2,
          averageRating: 4.2,
          reviewCount: 50,
          reviews: [],
        },
      ];

      mockPrisma.vendor.findMany.mockResolvedValue(mockVendors);

      const result = await service.getScores(123);

      expect(result).toEqual({
        1: { averageRating: 4.8, reviewCount: 100, userRating: 5 },
        2: { averageRating: 4.2, reviewCount: 50, userRating: null },
      });
    });
  });

  describe('createOrUpdateReview', () => {
    it('should create/update review and recalculate vendor stats', async () => {
      const mockTransactionCallback = jest.fn();
      const mockReviewStats = {
        _avg: { rating: 4.5 },
        _count: { rating: 10 },
      };
      const mockUpdatedVendor = {
        id: 1,
        averageRating: 4.5,
        reviewCount: 10,
      };

      mockPrisma.$transaction.mockImplementation((callback) => {
        return callback({
          review: {
            upsert: jest.fn().mockResolvedValue({}),
            aggregate: jest.fn().mockResolvedValue(mockReviewStats),
          },
          vendor: {
            update: jest.fn().mockResolvedValue(mockUpdatedVendor),
          },
        });
      });

      const result = await service.createOrUpdateReview(1, 123, { rating: 5 });

      expect(mockPrisma.$transaction).toHaveBeenCalled();
      expect(result).toEqual({
        id: 1,
        averageRating: 4.5,
        reviewCount: 10,
        userRating: 5,
      });
    });
  });

  describe('deleteReview', () => {
    it('should delete review and recalculate vendor stats', async () => {
      const mockReviewStats = {
        _avg: { rating: 4.0 },
        _count: { rating: 5 },
      };
      const mockUpdatedVendor = {
        id: 1,
        averageRating: 4.0,
        reviewCount: 5,
      };

      mockPrisma.$transaction.mockImplementation((callback) => {
        return callback({
          review: {
            deleteMany: jest.fn().mockResolvedValue({ count: 1 }),
            aggregate: jest.fn().mockResolvedValue(mockReviewStats),
          },
          vendor: {
            update: jest.fn().mockResolvedValue(mockUpdatedVendor),
          },
        });
      });

      const result = await service.deleteReview(1, 123);

      expect(mockPrisma.$transaction).toHaveBeenCalled();
      expect(result).toEqual({
        id: 1,
        averageRating: 4.0,
        reviewCount: 5,
        userRating: null,
      });
    });

    it('should return null when no review to delete', async () => {
      mockPrisma.$transaction.mockImplementation((callback) => {
        return callback({
          review: {
            deleteMany: jest.fn().mockResolvedValue({ count: 0 }),
          },
        });
      });

      const result = await service.deleteReview(1, 123);

      expect(result).toBeNull();
    });
  });

  describe('findOne', () => {
    it('should return a specific vendor', async () => {
      const mockVendor = {
        id: 1,
        name: 'NovelKeys',
        website: 'novelkeys.com',
        location: 'United States',
        description: 'Premium keyboards',
        averageRating: 4.8,
        reviewCount: 100,
      };

      mockPrisma.vendor.findUnique.mockResolvedValue(mockVendor);

      const result = await service.findOne(1);

      expect(mockPrisma.vendor.findUnique).toHaveBeenCalledWith({
        where: { id: 1 },
        select: {
          id: true,
          name: true,
          website: true,
          location: true,
          description: true,
          averageRating: true,
          reviewCount: true,
        },
      });

      expect(result).toEqual(mockVendor);
    });
  });
});