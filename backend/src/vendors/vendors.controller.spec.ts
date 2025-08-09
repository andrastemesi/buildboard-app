import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { VendorsController } from './vendors.controller';
import { VendorsService } from './vendors.service';

describe('VendorsController', () => {
  let controller: VendorsController;
  let service: VendorsService;

  const mockVendorsService = {
    findAll: jest.fn(),
    getScores: jest.fn(),
    findOne: jest.fn(),
    createOrUpdateReview: jest.fn(),
    deleteReview: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [VendorsController],
      providers: [
        {
          provide: VendorsService,
          useValue: mockVendorsService,
        },
      ],
    }).compile();

    controller = module.get<VendorsController>(VendorsController);
    service = module.get<VendorsService>(VendorsService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('findAll', () => {
    it('should return all vendors without user context', async () => {
      const mockVendors = [
        { id: 1, name: 'NovelKeys', userRating: null },
        { id: 2, name: 'Drop', userRating: null },
      ];

      mockVendorsService.findAll.mockResolvedValue(mockVendors);

      const req = { user: undefined };
      const result = await controller.findAll(req);

      expect(service.findAll).toHaveBeenCalledWith(undefined);
      expect(result).toEqual({ vendors: mockVendors });
    });

    it('should return all vendors with user context', async () => {
      const mockVendors = [
        { id: 1, name: 'NovelKeys', userRating: 5 },
        { id: 2, name: 'Drop', userRating: null },
      ];

      mockVendorsService.findAll.mockResolvedValue(mockVendors);

      const req = { user: { userId: 123 } };
      const result = await controller.findAll(req);

      expect(service.findAll).toHaveBeenCalledWith(123);
      expect(result).toEqual({ vendors: mockVendors });
    });
  });

  describe('getScores', () => {
    it('should return vendor scores', async () => {
      const mockScores = {
        1: { averageRating: 4.8, reviewCount: 100, userRating: 5 },
        2: { averageRating: 4.2, reviewCount: 50, userRating: null },
      };

      mockVendorsService.getScores.mockResolvedValue(mockScores);

      const req = { user: { userId: 123 } };
      const result = await controller.getScores(req);

      expect(service.getScores).toHaveBeenCalledWith(123);
      expect(result).toEqual({ scores: mockScores });
    });
  });

  describe('createReview', () => {
    it('should create a review successfully', async () => {
      const mockVendor = { id: 1, name: 'NovelKeys' };
      const mockUpdatedVendor = {
        id: 1,
        averageRating: 4.5,
        reviewCount: 10,
        userRating: 5,
      };

      mockVendorsService.findOne.mockResolvedValue(mockVendor);
      mockVendorsService.createOrUpdateReview.mockResolvedValue(mockUpdatedVendor);

      const req = { user: { userId: 123 } };
      const createReviewDto = { rating: 5 };

      const result = await controller.createReview(1, req, createReviewDto);

      expect(service.findOne).toHaveBeenCalledWith(1);
      expect(service.createOrUpdateReview).toHaveBeenCalledWith(1, 123, createReviewDto);
      expect(result).toEqual({ vendor: mockUpdatedVendor });
    });

    it('should throw NotFoundException when vendor does not exist', async () => {
      mockVendorsService.findOne.mockResolvedValue(null);

      const req = { user: { userId: 123 } };
      const createReviewDto = { rating: 5 };

      await expect(controller.createReview(999, req, createReviewDto))
        .rejects
        .toThrow(NotFoundException);

      expect(service.findOne).toHaveBeenCalledWith(999);
      expect(service.createOrUpdateReview).not.toHaveBeenCalled();
    });
  });

  describe('deleteReview', () => {
    it('should delete a review successfully', async () => {
      const mockVendor = { id: 1, name: 'NovelKeys' };
      const mockUpdatedVendor = {
        id: 1,
        averageRating: 4.0,
        reviewCount: 9,
        userRating: null,
      };

      mockVendorsService.findOne.mockResolvedValue(mockVendor);
      mockVendorsService.deleteReview.mockResolvedValue(mockUpdatedVendor);

      const req = { user: { userId: 123 } };

      const result = await controller.deleteReview(1, req);

      expect(service.findOne).toHaveBeenCalledWith(1);
      expect(service.deleteReview).toHaveBeenCalledWith(1, 123);
      expect(result).toEqual({ vendor: mockUpdatedVendor });
    });

    it('should throw NotFoundException when vendor does not exist', async () => {
      mockVendorsService.findOne.mockResolvedValue(null);

      const req = { user: { userId: 123 } };

      await expect(controller.deleteReview(999, req))
        .rejects
        .toThrow(NotFoundException);

      expect(service.findOne).toHaveBeenCalledWith(999);
      expect(service.deleteReview).not.toHaveBeenCalled();
    });

    it('should throw NotFoundException when review does not exist', async () => {
      const mockVendor = { id: 1, name: 'NovelKeys' };
      mockVendorsService.findOne.mockResolvedValue(mockVendor);
      mockVendorsService.deleteReview.mockResolvedValue(null);

      const req = { user: { userId: 123 } };

      await expect(controller.deleteReview(1, req))
        .rejects
        .toThrow(NotFoundException);

      expect(service.findOne).toHaveBeenCalledWith(1);
      expect(service.deleteReview).toHaveBeenCalledWith(1, 123);
    });
  });
});