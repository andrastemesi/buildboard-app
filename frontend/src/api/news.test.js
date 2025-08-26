import { fetchNews, fetchNewsScores } from './news';
import client from './client';

// Mock the client
jest.mock('./client');

describe('News API', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('fetchNews', () => {
    it('should fetch news items successfully', async () => {
      const mockNewsData = {
        news: [
          {
            id: 1,
            title: 'Test Keyboard',
            link: 'https://example.com/keyboard',
            createdDate: '2025-01-15T00:00:00.000Z',
            productType: 'Keyboard',
            description: 'A test keyboard description',
            price: '$150',
            groupBuyStartDate: '2025-02-01T00:00:00.000Z',
            details: [
              { key: 'Layout', value: '65%' },
              { key: 'Material', value: 'Aluminum' }
            ]
          },
          {
            id: 2,
            title: 'Test Keycaps',
            link: 'https://example.com/keycaps',
            createdDate: '2025-01-10T00:00:00.000Z',
            productType: 'Keycaps',
            description: 'A test keycap set',
            price: 'TBD',
            groupBuyStartDate: null,
            details: [
              { key: 'Material', value: 'PBT' }
            ]
          }
        ]
      };

      client.get.mockResolvedValue({ data: mockNewsData });

      const result = await fetchNews();

      expect(client.get).toHaveBeenCalledWith('/news');
      expect(result).toEqual(mockNewsData);
    });

    it('should handle API errors', async () => {
      const mockError = new Error('Network error');
      client.get.mockRejectedValue(mockError);

      await expect(fetchNews()).rejects.toThrow('Network error');
      expect(client.get).toHaveBeenCalledWith('/news');
    });

    it('should handle empty news response', async () => {
      const mockEmptyResponse = { news: [] };
      client.get.mockResolvedValue({ data: mockEmptyResponse });

      const result = await fetchNews();

      expect(client.get).toHaveBeenCalledWith('/news');
      expect(result).toEqual(mockEmptyResponse);
    });
  });

  describe('fetchNewsScores', () => {
    it('should fetch news scores successfully', async () => {
      const mockScoresData = {
        scores: {
          1: { createdDate: '2025-01-15T00:00:00.000Z' },
          2: { createdDate: '2025-01-10T00:00:00.000Z' }
        }
      };

      client.get.mockResolvedValue({ data: mockScoresData });

      const result = await fetchNewsScores();

      expect(client.get).toHaveBeenCalledWith('/news/scores');
      expect(result).toEqual(mockScoresData);
    });

    it('should handle API errors', async () => {
      const mockError = new Error('Server error');
      client.get.mockRejectedValue(mockError);

      await expect(fetchNewsScores()).rejects.toThrow('Server error');
      expect(client.get).toHaveBeenCalledWith('/news/scores');
    });

    it('should handle empty scores response', async () => {
      const mockEmptyScores = { scores: {} };
      client.get.mockResolvedValue({ data: mockEmptyScores });

      const result = await fetchNewsScores();

      expect(client.get).toHaveBeenCalledWith('/news/scores');
      expect(result).toEqual(mockEmptyScores);
    });
  });
}); 