import { reportAPI } from './report';
import apiClient from './client';

// Mock the API client
jest.mock('./client', () => ({
  post: jest.fn(),
}));

describe('reportAPI', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('toggleReport', () => {
    it('should make POST request to correct endpoint', async () => {
      const mockResponse = {
        data: {
          reported: true,
          message: 'Build reported successfully'
        }
      };

      apiClient.post.mockResolvedValue(mockResponse);

      const result = await reportAPI.toggleReport(123);

      expect(apiClient.post).toHaveBeenCalledWith('/builds/123/report');
      expect(result).toEqual(mockResponse.data);
    });

    it('should handle successful report creation', async () => {
      const mockResponse = {
        data: {
          reported: true,
          message: 'Build reported successfully'
        }
      };

      apiClient.post.mockResolvedValue(mockResponse);

      const result = await reportAPI.toggleReport(456);

      expect(apiClient.post).toHaveBeenCalledWith('/builds/456/report');
      expect(result.reported).toBe(true);
      expect(result.message).toBe('Build reported successfully');
    });

    it('should handle successful report removal', async () => {
      const mockResponse = {
        data: {
          reported: false,
          message: 'Report removed'
        }
      };

      apiClient.post.mockResolvedValue(mockResponse);

      const result = await reportAPI.toggleReport(789);

      expect(apiClient.post).toHaveBeenCalledWith('/builds/789/report');
      expect(result.reported).toBe(false);
      expect(result.message).toBe('Report removed');
    });

    it('should handle string buildId parameters', async () => {
      const mockResponse = {
        data: {
          reported: true,
          message: 'Build reported successfully'
        }
      };

      apiClient.post.mockResolvedValue(mockResponse);

      const result = await reportAPI.toggleReport('string-id');

      expect(apiClient.post).toHaveBeenCalledWith('/builds/string-id/report');
      expect(result).toEqual(mockResponse.data);
    });

    it('should throw error when API call fails', async () => {
      const mockError = new Error('Network error');
      apiClient.post.mockRejectedValue(mockError);

      await expect(reportAPI.toggleReport(123)).rejects.toThrow('Network error');
      expect(apiClient.post).toHaveBeenCalledWith('/builds/123/report');
    });

    it('should throw error with response data when server returns error', async () => {
      const mockError = {
        response: {
          status: 400,
          data: {
            message: 'You cannot report your own build'
          }
        }
      };

      apiClient.post.mockRejectedValue(mockError);

      await expect(reportAPI.toggleReport(123)).rejects.toMatchObject(mockError);
      expect(apiClient.post).toHaveBeenCalledWith('/builds/123/report');
    });

    it('should handle 404 errors', async () => {
      const mockError = {
        response: {
          status: 404,
          data: {
            message: 'Build not found'
          }
        }
      };

      apiClient.post.mockRejectedValue(mockError);

      await expect(reportAPI.toggleReport(999)).rejects.toMatchObject(mockError);
      expect(apiClient.post).toHaveBeenCalledWith('/builds/999/report');
    });

    it('should handle rate limit errors', async () => {
      const mockError = {
        response: {
          status: 429,
          data: {
            message: 'Too many requests'
          }
        }
      };

      apiClient.post.mockRejectedValue(mockError);

      await expect(reportAPI.toggleReport(123)).rejects.toMatchObject(mockError);
      expect(apiClient.post).toHaveBeenCalledWith('/builds/123/report');
    });

    it('should handle network errors without response', async () => {
      const mockError = {
        request: {},
        message: 'Network Error'
      };

      apiClient.post.mockRejectedValue(mockError);

      await expect(reportAPI.toggleReport(123)).rejects.toMatchObject(mockError);
      expect(apiClient.post).toHaveBeenCalledWith('/builds/123/report');
    });

    it('should handle authentication errors', async () => {
      const mockError = {
        response: {
          status: 401,
          data: {
            message: 'Unauthorized'
          }
        }
      };

      apiClient.post.mockRejectedValue(mockError);

      await expect(reportAPI.toggleReport(123)).rejects.toMatchObject(mockError);
      expect(apiClient.post).toHaveBeenCalledWith('/builds/123/report');
    });

    it('should pass through API response data correctly', async () => {
      const mockResponse = {
        data: {
          reported: true,
          message: 'Build reported successfully',
          buildId: 123,
          userId: 456,
          timestamp: '2024-01-01T00:00:00Z'
        }
      };

      apiClient.post.mockResolvedValue(mockResponse);

      const result = await reportAPI.toggleReport(123);

      expect(result).toEqual(mockResponse.data);
      expect(result.buildId).toBe(123);
      expect(result.userId).toBe(456);
      expect(result.timestamp).toBe('2024-01-01T00:00:00Z');
    });

    it('should handle empty response data', async () => {
      const mockResponse = {
        data: {}
      };

      apiClient.post.mockResolvedValue(mockResponse);

      const result = await reportAPI.toggleReport(123);

      expect(result).toEqual({});
      expect(apiClient.post).toHaveBeenCalledWith('/builds/123/report');
    });

    it('should handle malformed buildId parameters', async () => {
      const mockResponse = {
        data: {
          reported: true,
          message: 'Build reported successfully'
        }
      };

      apiClient.post.mockResolvedValue(mockResponse);

      // Test with various parameter types
      await reportAPI.toggleReport(0);
      expect(apiClient.post).toHaveBeenCalledWith('/builds/0/report');

      await reportAPI.toggleReport('');
      expect(apiClient.post).toHaveBeenCalledWith('/builds//report');

      await reportAPI.toggleReport(null);
      expect(apiClient.post).toHaveBeenCalledWith('/builds/null/report');

      await reportAPI.toggleReport(undefined);
      expect(apiClient.post).toHaveBeenCalledWith('/builds/undefined/report');
    });
  });

  describe('reportUser', () => {
    it('should make POST request to correct endpoint', async () => {
      const mockResponse = {
        data: {
          reported: true,
          message: 'User reported successfully'
        }
      };

      apiClient.post.mockResolvedValue(mockResponse);

      const result = await reportAPI.reportUser(123);

      expect(apiClient.post).toHaveBeenCalledWith('/users/123/report');
      expect(result).toEqual(mockResponse.data);
    });

    it('should handle successful user report', async () => {
      const mockResponse = {
        data: {
          reported: true,
          message: 'User reported successfully'
        }
      };

      apiClient.post.mockResolvedValue(mockResponse);

      const result = await reportAPI.reportUser(456);

      expect(apiClient.post).toHaveBeenCalledWith('/users/456/report');
      expect(result.reported).toBe(true);
      expect(result.message).toBe('User reported successfully');
    });

    it('should handle string userId parameters', async () => {
      const mockResponse = {
        data: {
          reported: true,
          message: 'User reported successfully'
        }
      };

      apiClient.post.mockResolvedValue(mockResponse);

      const result = await reportAPI.reportUser('user-id');

      expect(apiClient.post).toHaveBeenCalledWith('/users/user-id/report');
      expect(result).toEqual(mockResponse.data);
    });

    it('should throw error when API call fails', async () => {
      const mockError = new Error('Network error');
      apiClient.post.mockRejectedValue(mockError);

      await expect(reportAPI.reportUser(123)).rejects.toThrow('Network error');
      expect(apiClient.post).toHaveBeenCalledWith('/users/123/report');
    });

    it('should handle self-reporting errors', async () => {
      const mockError = {
        response: {
          status: 400,
          data: {
            message: 'You cannot report yourself'
          }
        }
      };

      apiClient.post.mockRejectedValue(mockError);

      await expect(reportAPI.reportUser(123)).rejects.toMatchObject(mockError);
      expect(apiClient.post).toHaveBeenCalledWith('/users/123/report');
    });

    it('should handle duplicate report errors', async () => {
      const mockError = {
        response: {
          status: 400,
          data: {
            message: 'You have already reported this user'
          }
        }
      };

      apiClient.post.mockRejectedValue(mockError);

      await expect(reportAPI.reportUser(456)).rejects.toMatchObject(mockError);
      expect(apiClient.post).toHaveBeenCalledWith('/users/456/report');
    });

    it('should handle user not found errors', async () => {
      const mockError = {
        response: {
          status: 404,
          data: {
            message: 'User not found'
          }
        }
      };

      apiClient.post.mockRejectedValue(mockError);

      await expect(reportAPI.reportUser(999)).rejects.toMatchObject(mockError);
      expect(apiClient.post).toHaveBeenCalledWith('/users/999/report');
    });

    it('should handle authentication errors', async () => {
      const mockError = {
        response: {
          status: 401,
          data: {
            message: 'Unauthorized'
          }
        }
      };

      apiClient.post.mockRejectedValue(mockError);

      await expect(reportAPI.reportUser(123)).rejects.toMatchObject(mockError);
      expect(apiClient.post).toHaveBeenCalledWith('/users/123/report');
    });

    it('should handle invalid user ID format errors', async () => {
      const mockError = {
        response: {
          status: 400,
          data: {
            message: 'Invalid user ID format'
          }
        }
      };

      apiClient.post.mockRejectedValue(mockError);

      await expect(reportAPI.reportUser('invalid-id')).rejects.toMatchObject(mockError);
      expect(apiClient.post).toHaveBeenCalledWith('/users/invalid-id/report');
    });
  });

  describe('API structure', () => {
    it('should export reportAPI as default', () => {
      const defaultExport = require('./report').default;
      expect(defaultExport).toBe(reportAPI);
    });

    it('should have toggleReport method', () => {
      expect(reportAPI).toHaveProperty('toggleReport');
      expect(typeof reportAPI.toggleReport).toBe('function');
    });

    it('should have all expected methods', () => {
      const methods = Object.keys(reportAPI).sort();
      expect(methods).toEqual(['reportUser', 'toggleReport']);
    });
  });
}); 