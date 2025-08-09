import { fetchVendors, fetchVendorScores, submitVendorReview, deleteVendorReview } from './vendors';
import client from './client';

// Mock the client
jest.mock('./client');

describe('Vendors API', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('fetchVendors', () => {
    it('should fetch all vendors successfully', async () => {
      const mockResponse = {
        data: {
          vendors: [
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
          ],
        },
      };

      client.get.mockResolvedValue(mockResponse);

      const result = await fetchVendors();

      expect(client.get).toHaveBeenCalledWith('/vendors');
      expect(result).toEqual(mockResponse.data);
    });

    it('should handle fetch vendors error', async () => {
      const error = new Error('Network error');
      client.get.mockRejectedValue(error);

      await expect(fetchVendors()).rejects.toThrow('Network error');
      expect(client.get).toHaveBeenCalledWith('/vendors');
    });
  });

  describe('fetchVendorScores', () => {
    it('should fetch vendor scores successfully', async () => {
      const mockResponse = {
        data: {
          scores: {
            1: { averageRating: 4.8, reviewCount: 100, userRating: 5 },
            2: { averageRating: 4.2, reviewCount: 50, userRating: null },
          },
        },
      };

      client.get.mockResolvedValue(mockResponse);

      const result = await fetchVendorScores();

      expect(client.get).toHaveBeenCalledWith('/vendors/scores');
      expect(result).toEqual(mockResponse.data);
    });

    it('should handle fetch vendor scores error', async () => {
      const error = new Error('Unauthorized');
      client.get.mockRejectedValue(error);

      await expect(fetchVendorScores()).rejects.toThrow('Unauthorized');
      expect(client.get).toHaveBeenCalledWith('/vendors/scores');
    });
  });

  describe('submitVendorReview', () => {
    it('should submit vendor review successfully', async () => {
      const mockResponse = {
        data: {
          vendor: {
            id: 1,
            averageRating: 4.5,
            reviewCount: 101,
            userRating: 5,
          },
        },
      };

      client.post.mockResolvedValue(mockResponse);

      const result = await submitVendorReview(1, 5);

      expect(client.post).toHaveBeenCalledWith('/vendors/1/review', { rating: 5 });
      expect(result).toEqual(mockResponse.data);
    });

    it('should handle submit review error', async () => {
      const error = new Error('Validation failed');
      client.post.mockRejectedValue(error);

      await expect(submitVendorReview(1, 6)).rejects.toThrow('Validation failed');
      expect(client.post).toHaveBeenCalledWith('/vendors/1/review', { rating: 6 });
    });

    it('should submit review with different ratings', async () => {
      const mockResponse = {
        data: {
          vendor: {
            id: 2,
            averageRating: 3.0,
            reviewCount: 1,
            userRating: 3,
          },
        },
      };

      client.post.mockResolvedValue(mockResponse);

      const result = await submitVendorReview(2, 3);

      expect(client.post).toHaveBeenCalledWith('/vendors/2/review', { rating: 3 });
      expect(result).toEqual(mockResponse.data);
    });
  });

  describe('deleteVendorReview', () => {
    it('should delete vendor review successfully', async () => {
      const mockResponse = {
        data: {
          vendor: {
            id: 1,
            averageRating: 4.2,
            reviewCount: 99,
            userRating: null,
          },
        },
      };

      client.delete.mockResolvedValue(mockResponse);

      const result = await deleteVendorReview(1);

      expect(client.delete).toHaveBeenCalledWith('/vendors/1/review');
      expect(result).toEqual(mockResponse.data);
    });

    it('should handle delete review error', async () => {
      const error = new Error('Review not found');
      client.delete.mockRejectedValue(error);

      await expect(deleteVendorReview(999)).rejects.toThrow('Review not found');
      expect(client.delete).toHaveBeenCalledWith('/vendors/999/review');
    });
  });
});