import { getMyBuilds, getGalleryBuilds, createBuild, updateBuild, deleteBuild } from './builds';
import apiClient from './client';

jest.mock('./client');

describe('builds api', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('getMyBuilds', () => {
    it('should call the correct endpoint', async () => {
      const mockResponse = { data: [{ id: 1, name: 'Test Build' }] };
      apiClient.get.mockResolvedValue(mockResponse);
      
      const result = await getMyBuilds();
      
      expect(apiClient.get).toHaveBeenCalledWith('/builds');
      expect(result).toBe(mockResponse);
    });

    it('should handle API errors', async () => {
      const mockError = new Error('Network error');
      apiClient.get.mockRejectedValue(mockError);
      
      await expect(getMyBuilds()).rejects.toThrow('Network error');
      expect(apiClient.get).toHaveBeenCalledWith('/builds');
    });
  });

  describe('getGalleryBuilds', () => {
    it('should call with default parameters', async () => {
      const mockResponse = { data: [{ id: 1, name: 'Test Build' }] };
      apiClient.get.mockResolvedValue(mockResponse);
      
      const result = await getGalleryBuilds();
      
      expect(apiClient.get).toHaveBeenCalledWith('/builds/gallery?sort=newest&limit=10');
      expect(result).toBe(mockResponse);
    });

    it('should call with custom sort parameter', async () => {
      const mockResponse = { data: [] };
      apiClient.get.mockResolvedValue(mockResponse);
      
      await getGalleryBuilds('top');
      
      expect(apiClient.get).toHaveBeenCalledWith('/builds/gallery?sort=top&limit=10');
    });

    it('should call with custom limit parameter', async () => {
      const mockResponse = { data: [] };
      apiClient.get.mockResolvedValue(mockResponse);
      
      await getGalleryBuilds('newest', 20);
      
      expect(apiClient.get).toHaveBeenCalledWith('/builds/gallery?sort=newest&limit=20');
    });

    it('should call with cursor parameter', async () => {
      const mockResponse = { data: [] };
      apiClient.get.mockResolvedValue(mockResponse);
      
      await getGalleryBuilds('newest', 10, 'cursor123');
      
      expect(apiClient.get).toHaveBeenCalledWith('/builds/gallery?sort=newest&limit=10&cursor=cursor123');
    });

    it('should call with all custom parameters', async () => {
      const mockResponse = { data: [] };
      apiClient.get.mockResolvedValue(mockResponse);
      
      await getGalleryBuilds('top', 15, 'nextPage456');
      
      expect(apiClient.get).toHaveBeenCalledWith('/builds/gallery?sort=top&limit=15&cursor=nextPage456');
    });

    it('should handle numeric cursor parameter', async () => {
      const mockResponse = { data: [] };
      apiClient.get.mockResolvedValue(mockResponse);
      
      await getGalleryBuilds('newest', 10, 123);
      
      expect(apiClient.get).toHaveBeenCalledWith('/builds/gallery?sort=newest&limit=10&cursor=123');
    });

    it('should handle null cursor parameter', async () => {
      const mockResponse = { data: [] };
      apiClient.get.mockResolvedValue(mockResponse);
      
      await getGalleryBuilds('newest', 10, null);
      
      expect(apiClient.get).toHaveBeenCalledWith('/builds/gallery?sort=newest&limit=10');
    });

    it('should handle undefined cursor parameter', async () => {
      const mockResponse = { data: [] };
      apiClient.get.mockResolvedValue(mockResponse);
      
      await getGalleryBuilds('newest', 10, undefined);
      
      expect(apiClient.get).toHaveBeenCalledWith('/builds/gallery?sort=newest&limit=10');
    });

    it('should handle API errors', async () => {
      const mockError = new Error('Server error');
      apiClient.get.mockRejectedValue(mockError);
      
      await expect(getGalleryBuilds()).rejects.toThrow('Server error');
      expect(apiClient.get).toHaveBeenCalledWith('/builds/gallery?sort=newest&limit=10');
    });
  });

  describe('createBuild', () => {
    it('should call the correct endpoint with the correct data', async () => {
      const buildData = { name: 'Test Build', description: 'A test build' };
      const mockResponse = { data: { id: 1, ...buildData } };
      apiClient.post.mockResolvedValue(mockResponse);
      
      const result = await createBuild(buildData);
      
      expect(apiClient.post).toHaveBeenCalledWith('/builds', buildData);
      expect(result).toBe(mockResponse);
    });

    it('should handle empty build data', async () => {
      const buildData = {};
      const mockResponse = { data: { id: 1 } };
      apiClient.post.mockResolvedValue(mockResponse);
      
      await createBuild(buildData);
      
      expect(apiClient.post).toHaveBeenCalledWith('/builds', buildData);
    });

    it('should handle API errors', async () => {
      const buildData = { name: 'Test Build' };
      const mockError = new Error('Validation error');
      apiClient.post.mockRejectedValue(mockError);
      
      await expect(createBuild(buildData)).rejects.toThrow('Validation error');
      expect(apiClient.post).toHaveBeenCalledWith('/builds', buildData);
    });
  });

  describe('updateBuild', () => {
    it('should call the correct endpoint with the correct data', async () => {
      const buildData = { name: 'Updated Build', description: 'Updated description' };
      const mockResponse = { data: { id: 1, ...buildData } };
      apiClient.patch.mockResolvedValue(mockResponse);
      
      const result = await updateBuild(1, buildData);
      
      expect(apiClient.patch).toHaveBeenCalledWith('/builds/1', buildData);
      expect(result).toBe(mockResponse);
    });

    it('should handle string ID parameter', async () => {
      const buildData = { name: 'Updated Build' };
      const mockResponse = { data: { id: '1', ...buildData } };
      apiClient.patch.mockResolvedValue(mockResponse);
      
      await updateBuild('1', buildData);
      
      expect(apiClient.patch).toHaveBeenCalledWith('/builds/1', buildData);
    });

    it('should handle empty update data', async () => {
      const buildData = {};
      const mockResponse = { data: { id: 1 } };
      apiClient.patch.mockResolvedValue(mockResponse);
      
      await updateBuild(1, buildData);
      
      expect(apiClient.patch).toHaveBeenCalledWith('/builds/1', buildData);
    });

    it('should handle API errors', async () => {
      const buildData = { name: 'Updated Build' };
      const mockError = new Error('Not found');
      apiClient.patch.mockRejectedValue(mockError);
      
      await expect(updateBuild(1, buildData)).rejects.toThrow('Not found');
      expect(apiClient.patch).toHaveBeenCalledWith('/builds/1', buildData);
    });
  });

  describe('deleteBuild', () => {
    it('should call the correct endpoint', async () => {
      const mockResponse = { data: { success: true } };
      apiClient.delete.mockResolvedValue(mockResponse);
      
      const result = await deleteBuild(1);
      
      expect(apiClient.delete).toHaveBeenCalledWith('/builds/1');
      expect(result).toBe(mockResponse);
    });

    it('should handle string ID parameter', async () => {
      const mockResponse = { data: { success: true } };
      apiClient.delete.mockResolvedValue(mockResponse);
      
      await deleteBuild('1');
      
      expect(apiClient.delete).toHaveBeenCalledWith('/builds/1');
    });

    it('should handle API errors', async () => {
      const mockError = new Error('Forbidden');
      apiClient.delete.mockRejectedValue(mockError);
      
      await expect(deleteBuild(1)).rejects.toThrow('Forbidden');
      expect(apiClient.delete).toHaveBeenCalledWith('/builds/1');
    });
  });
});
