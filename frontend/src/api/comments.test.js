import { commentsAPI } from './comments';
import apiClient from './client';

// Mock the API client
jest.mock('./client');

describe('Comments API', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('getComments', () => {
    it('should fetch comments successfully with default parameters', async () => {
      const mockResponse = {
        data: {
          comments: [
            { id: 1, content: 'Great build!', user: { username: 'testuser' } },
            { id: 2, content: 'Nice keycaps!', user: { username: 'testuser2' } },
          ],
          total: 2,
        },
      };

      apiClient.get.mockResolvedValue(mockResponse);

      const result = await commentsAPI.getComments(1);

      expect(apiClient.get).toHaveBeenCalledWith('/builds/1/comments');
      expect(result).toEqual(mockResponse.data);
    });


    it('should handle getComments API error', async () => {
      const mockError = new Error('Network error');
      apiClient.get.mockRejectedValue(mockError);

      await expect(commentsAPI.getComments(1)).rejects.toThrow('Network error');

      expect(apiClient.get).toHaveBeenCalledWith('/builds/1/comments');
    });

    it('should handle getComments with very large buildId', async () => {
      const mockResponse = {
        data: {
          comments: [],
          total: 0,
        },
      };

      apiClient.get.mockResolvedValue(mockResponse);

      await commentsAPI.getComments(999999);

      expect(apiClient.get).toHaveBeenCalledWith('/builds/999999/comments');
    });

    it('should handle server error responses', async () => {
      const serverError = {
        response: {
          status: 500,
          data: { message: 'Internal server error' },
        },
      };
      apiClient.get.mockRejectedValue(serverError);

      await expect(commentsAPI.getComments(1)).rejects.toEqual(serverError);

      expect(apiClient.get).toHaveBeenCalledWith('/builds/1/comments');
    });

    it('should handle not found error (404)', async () => {
      const notFoundError = {
        response: {
          status: 404,
          data: { message: 'Build not found' },
        },
      };
      apiClient.get.mockRejectedValue(notFoundError);

      await expect(commentsAPI.getComments(999)).rejects.toEqual(notFoundError);

      expect(apiClient.get).toHaveBeenCalledWith('/builds/999/comments');
    });
  });

  describe('createComment', () => {
    it('should create comment successfully', async () => {
      const mockResponse = {
        data: {
          id: 3,
          content: 'Amazing build!',
          createdAt: new Date().toISOString(),
          user: { id: 1, username: 'testuser' },
        },
      };

      apiClient.post.mockResolvedValue(mockResponse);

      const result = await commentsAPI.createComment(1, 'Amazing build!');

      expect(apiClient.post).toHaveBeenCalledWith('/builds/1/comments', {
        content: 'Amazing build!',
      });
      expect(result).toEqual(mockResponse.data);
    });

    it('should trim whitespace from comment content', async () => {
      const mockResponse = {
        data: {
          id: 3,
          content: 'Trimmed comment',
          createdAt: new Date().toISOString(),
          user: { id: 1, username: 'testuser' },
        },
      };

      apiClient.post.mockResolvedValue(mockResponse);

      await commentsAPI.createComment(1, '  Trimmed comment  ');

      expect(apiClient.post).toHaveBeenCalledWith('/builds/1/comments', {
        content: 'Trimmed comment',
      });
    });

    it('should handle validation error (400)', async () => {
      const validationError = {
        response: {
          status: 400,
          data: { message: 'Comment cannot exceed 150 characters' },
        },
      };
      apiClient.post.mockRejectedValue(validationError);

      await expect(
        commentsAPI.createComment(1, 'a'.repeat(151))
      ).rejects.toEqual(validationError);

      expect(apiClient.post).toHaveBeenCalledWith('/builds/1/comments', {
        content: 'a'.repeat(151),
      });
    });

    it('should handle build not found error (404)', async () => {
      const notFoundError = {
        response: {
          status: 404,
          data: { message: 'Build not found' },
        },
      };
      apiClient.post.mockRejectedValue(notFoundError);

      await expect(
        commentsAPI.createComment(999, 'Test comment')
      ).rejects.toEqual(notFoundError);

      expect(apiClient.post).toHaveBeenCalledWith('/builds/999/comments', {
        content: 'Test comment',
      });
    });

    it('should handle unauthorized error (401)', async () => {
      const unauthorizedError = {
        response: {
          status: 401,
          data: { message: 'Authentication required' },
        },
      };
      apiClient.post.mockRejectedValue(unauthorizedError);

      await expect(
        commentsAPI.createComment(1, 'Test comment')
      ).rejects.toEqual(unauthorizedError);

      expect(apiClient.post).toHaveBeenCalledWith('/builds/1/comments', {
        content: 'Test comment',
      });
    });

    it('should handle network error', async () => {
      const networkError = new Error('Network error');
      apiClient.post.mockRejectedValue(networkError);

      await expect(
        commentsAPI.createComment(1, 'Test comment')
      ).rejects.toThrow('Network error');

      expect(apiClient.post).toHaveBeenCalledWith('/builds/1/comments', {
        content: 'Test comment',
      });
    });

    it('should handle empty comment content after trimming', async () => {
      const validationError = {
        response: {
          status: 400,
          data: { message: 'Comment content is required' },
        },
      };
      apiClient.post.mockRejectedValue(validationError);

      await expect(
        commentsAPI.createComment(1, '   ')
      ).rejects.toEqual(validationError);

      expect(apiClient.post).toHaveBeenCalledWith('/builds/1/comments', {
        content: '',
      });
    });
  });

  describe('deleteComment', () => {
    it('should delete comment successfully', async () => {
      const mockResponse = {
        data: { message: 'Comment deleted successfully' },
      };

      apiClient.delete.mockResolvedValue(mockResponse);

      const result = await commentsAPI.deleteComment(1);

      expect(apiClient.delete).toHaveBeenCalledWith('/builds/0/comments/1');
      expect(result).toEqual(mockResponse.data);
    });

    it('should handle comment not found error (404)', async () => {
      const notFoundError = {
        response: {
          status: 404,
          data: { message: 'Comment not found' },
        },
      };
      apiClient.delete.mockRejectedValue(notFoundError);

      await expect(commentsAPI.deleteComment(999)).rejects.toEqual(notFoundError);

      expect(apiClient.delete).toHaveBeenCalledWith('/builds/0/comments/999');
    });

    it('should handle unauthorized deletion (403)', async () => {
      const forbiddenError = {
        response: {
          status: 403,
          data: { message: 'You can only delete your own comments' },
        },
      };
      apiClient.delete.mockRejectedValue(forbiddenError);

      await expect(commentsAPI.deleteComment(1)).rejects.toEqual(forbiddenError);

      expect(apiClient.delete).toHaveBeenCalledWith('/builds/0/comments/1');
    });

    it('should handle server error during deletion', async () => {
      const serverError = {
        response: {
          status: 500,
          data: { message: 'Internal server error' },
        },
      };
      apiClient.delete.mockRejectedValue(serverError);

      await expect(commentsAPI.deleteComment(1)).rejects.toEqual(serverError);

      expect(apiClient.delete).toHaveBeenCalledWith('/builds/0/comments/1');
    });

    it('should handle network error during deletion', async () => {
      const networkError = new Error('Network timeout');
      apiClient.delete.mockRejectedValue(networkError);

      await expect(commentsAPI.deleteComment(1)).rejects.toThrow('Network timeout');

      expect(apiClient.delete).toHaveBeenCalledWith('/builds/0/comments/1');
    });

    it('should delete comment with large ID', async () => {
      const mockResponse = {
        data: { message: 'Comment deleted successfully' },
      };

      apiClient.delete.mockResolvedValue(mockResponse);

      await commentsAPI.deleteComment(999999);

      expect(apiClient.delete).toHaveBeenCalledWith('/builds/0/comments/999999');
    });
  });

  describe('reportComment', () => {
    it('should report comment successfully', async () => {
      const mockResponse = {
        data: { message: 'Comment reported successfully' },
      };

      apiClient.post.mockResolvedValue(mockResponse);

      const result = await commentsAPI.reportComment(1);

      expect(apiClient.post).toHaveBeenCalledWith('/builds/0/comments/1/report');
      expect(result).toEqual(mockResponse.data);
    });

    it('should handle comment not found error (404)', async () => {
      const notFoundError = {
        response: {
          status: 404,
          data: { message: 'Comment not found' },
        },
      };
      apiClient.post.mockRejectedValue(notFoundError);

      await expect(commentsAPI.reportComment(999)).rejects.toEqual(notFoundError);

      expect(apiClient.post).toHaveBeenCalledWith('/builds/0/comments/999/report');
    });

    it('should handle already reported comment error (400)', async () => {
      const alreadyReportedError = {
        response: {
          status: 400,
          data: { message: 'You have already reported this comment' },
        },
      };
      apiClient.post.mockRejectedValue(alreadyReportedError);

      await expect(commentsAPI.reportComment(1)).rejects.toEqual(alreadyReportedError);

      expect(apiClient.post).toHaveBeenCalledWith('/builds/0/comments/1/report');
    });

    it('should handle reporting own comment error (400)', async () => {
      const ownCommentError = {
        response: {
          status: 400,
          data: { message: 'You cannot report your own comment' },
        },
      };
      apiClient.post.mockRejectedValue(ownCommentError);

      await expect(commentsAPI.reportComment(1)).rejects.toEqual(ownCommentError);

      expect(apiClient.post).toHaveBeenCalledWith('/builds/0/comments/1/report');
    });

    it('should handle unauthorized reporting (401)', async () => {
      const unauthorizedError = {
        response: {
          status: 401,
          data: { message: 'Authentication required' },
        },
      };
      apiClient.post.mockRejectedValue(unauthorizedError);

      await expect(commentsAPI.reportComment(1)).rejects.toEqual(unauthorizedError);

      expect(apiClient.post).toHaveBeenCalledWith('/builds/0/comments/1/report');
    });

    it('should handle server error during reporting', async () => {
      const serverError = {
        response: {
          status: 500,
          data: { message: 'Internal server error' },
        },
      };
      apiClient.post.mockRejectedValue(serverError);

      await expect(commentsAPI.reportComment(1)).rejects.toEqual(serverError);

      expect(apiClient.post).toHaveBeenCalledWith('/builds/0/comments/1/report');
    });

    it('should handle network error during reporting', async () => {
      const networkError = new Error('Connection timeout');
      apiClient.post.mockRejectedValue(networkError);

      await expect(commentsAPI.reportComment(1)).rejects.toThrow('Connection timeout');

      expect(apiClient.post).toHaveBeenCalledWith('/builds/0/comments/1/report');
    });

    it('should report comment with large ID', async () => {
      const mockResponse = {
        data: { message: 'Comment reported successfully' },
      };

      apiClient.post.mockResolvedValue(mockResponse);

      await commentsAPI.reportComment(999999);

      expect(apiClient.post).toHaveBeenCalledWith('/builds/0/comments/999999/report');
    });
  });

  describe('API client integration', () => {
    it('should use the same API client for all methods', async () => {
      const mockResponse = { data: {} };
      apiClient.get.mockResolvedValue(mockResponse);
      apiClient.post.mockResolvedValue(mockResponse);
      apiClient.delete.mockResolvedValue(mockResponse);

      await commentsAPI.getComments(1);
      await commentsAPI.createComment(1, 'test');
      await commentsAPI.deleteComment(1);
      await commentsAPI.reportComment(1);

      expect(apiClient.get).toHaveBeenCalledTimes(1);
      expect(apiClient.post).toHaveBeenCalledTimes(2); // createComment and reportComment
      expect(apiClient.delete).toHaveBeenCalledTimes(1);
    });
  });

  describe('URL construction', () => {
    it('should construct correct URLs for all endpoints', async () => {
      const mockResponse = { data: {} };
      apiClient.get.mockResolvedValue(mockResponse);
      apiClient.post.mockResolvedValue(mockResponse);
      apiClient.delete.mockResolvedValue(mockResponse);

      await commentsAPI.getComments(123);
      expect(apiClient.get).toHaveBeenCalledWith('/builds/123/comments');

      await commentsAPI.createComment(456, 'test');
      expect(apiClient.post).toHaveBeenCalledWith('/builds/456/comments', expect.any(Object));

      await commentsAPI.deleteComment(789);
      expect(apiClient.delete).toHaveBeenCalledWith('/builds/0/comments/789');

      await commentsAPI.reportComment(101112);
      expect(apiClient.post).toHaveBeenCalledWith('/builds/0/comments/101112/report');
    });
  });

  describe('Parameter handling', () => {
    it('should handle different data types for IDs', async () => {
      const mockResponse = { data: {} };
      apiClient.get.mockResolvedValue(mockResponse);
      apiClient.post.mockResolvedValue(mockResponse);
      apiClient.delete.mockResolvedValue(mockResponse);

      // Test with string IDs (should work as URLs are strings anyway)
      await commentsAPI.getComments('1');
      await commentsAPI.createComment('2', 'test');
      await commentsAPI.deleteComment('3');
      await commentsAPI.reportComment('4');

      expect(apiClient.get).toHaveBeenCalledWith('/builds/1/comments');
      expect(apiClient.post).toHaveBeenCalledWith('/builds/2/comments', expect.any(Object));
      expect(apiClient.delete).toHaveBeenCalledWith('/builds/0/comments/3');
      expect(apiClient.post).toHaveBeenCalledWith('/builds/0/comments/4/report');
    });

  });

  describe('Error propagation', () => {
    it('should propagate errors without modification', async () => {
      const originalError = {
        response: {
          status: 422,
          data: { errors: [{ field: 'content', message: 'Invalid content' }] },
        },
        request: {},
        message: 'Request failed',
      };

      apiClient.post.mockRejectedValue(originalError);

      try {
        await commentsAPI.createComment(1, 'test');
      } catch (error) {
        expect(error).toEqual(originalError);
        expect(error.response.status).toBe(422);
        expect(error.response.data.errors).toBeDefined();
      }
    });

    it('should propagate network errors without modification', async () => {
      const networkError = new Error('ECONNRESET');
      networkError.code = 'ECONNRESET';

      apiClient.get.mockRejectedValue(networkError);

      try {
        await commentsAPI.getComments(1);
      } catch (error) {
        expect(error).toEqual(networkError);
        expect(error.code).toBe('ECONNRESET');
        expect(error.message).toBe('ECONNRESET');
      }
    });
  });
});