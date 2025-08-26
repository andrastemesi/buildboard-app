import { getUserBuilds } from './users';
import apiClient from './client';

jest.mock('./client');

describe('Users API', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('getUserBuilds', () => {
    const userId = 123;
    const mockResponse = {
      data: {
        user: {
          id: userId,
          username: 'testuser',
          profilePicture: null,
          buildCount: 5,
          joinTier: '10+',
          isFirstUser: false,
          support: false,
        },
        builds: [
          {
            id: 1,
            name: 'Test Build',
            photos: ['photo1.jpg'],
            voteCount: 3,
            commentCount: 1,
            isVotedByUser: false,
            isReportedByUser: false,
            user: {
              id: userId,
              username: 'testuser',
              profilePicture: null,
              buildCount: 5,
              joinTier: '10+',
              isFirstUser: false,
              support: false,
            },
          },
        ],
      },
    };

    it('should make GET request to correct endpoint', async () => {
      apiClient.get.mockResolvedValue(mockResponse);

      const result = await getUserBuilds(userId);

      expect(apiClient.get).toHaveBeenCalledWith('/users/123/builds');
      expect(result).toEqual(mockResponse);
    });

    it('should handle string user IDs', async () => {
      apiClient.get.mockResolvedValue(mockResponse);

      await getUserBuilds('456');

      expect(apiClient.get).toHaveBeenCalledWith('/users/456/builds');
    });

    it('should handle API errors', async () => {
      const mockError = new Error('Network error');
      apiClient.get.mockRejectedValue(mockError);

      await expect(getUserBuilds(userId)).rejects.toThrow('Network error');
      expect(apiClient.get).toHaveBeenCalledWith('/users/123/builds');
    });

    it('should handle 404 errors', async () => {
      const mockError = {
        response: {
          status: 404,
          data: { message: 'User not found' },
        },
      };
      apiClient.get.mockRejectedValue(mockError);

      await expect(getUserBuilds(userId)).rejects.toEqual(mockError);
      expect(apiClient.get).toHaveBeenCalledWith('/users/123/builds');
    });

    it('should handle 403 errors', async () => {
      const mockError = {
        response: {
          status: 403,
          data: { message: 'Access forbidden' },
        },
      };
      apiClient.get.mockRejectedValue(mockError);

      await expect(getUserBuilds(userId)).rejects.toEqual(mockError);
      expect(apiClient.get).toHaveBeenCalledWith('/users/123/builds');
    });

    it('should work with zero builds', async () => {
      const emptyResponse = {
        data: {
          user: {
            id: userId,
            username: 'emptyuser',
            profilePicture: null,
            buildCount: 0,
            joinTier: 'recently',
            isFirstUser: false,
            support: false,
          },
          builds: [],
        },
      };

      apiClient.get.mockResolvedValue(emptyResponse);

      const result = await getUserBuilds(userId);

      expect(result.data.builds).toHaveLength(0);
      expect(result.data.user.buildCount).toBe(0);
    });

    it('should handle maximum builds (30)', async () => {
      const buildsArray = Array.from({ length: 30 }, (_, index) => ({
        id: index + 1,
        name: `Build ${index + 1}`,
        photos: [],
        voteCount: 0,
        commentCount: 0,
        isVotedByUser: false,
        isReportedByUser: false,
        user: {
          id: userId,
          username: 'testuser',
          profilePicture: null,
          buildCount: 30,
          joinTier: '10+',
          isFirstUser: false,
          support: false,
        },
      }));

      const maxBuildsResponse = {
        data: {
          user: {
            id: userId,
            username: 'poweruser',
            profilePicture: null,
            buildCount: 30,
            joinTier: '100+',
            isFirstUser: true,
            support: true,
          },
          builds: buildsArray,
        },
      };

      apiClient.get.mockResolvedValue(maxBuildsResponse);

      const result = await getUserBuilds(userId);

      expect(result.data.builds).toHaveLength(30);
      expect(result.data.user.buildCount).toBe(30);
    });
  });
});