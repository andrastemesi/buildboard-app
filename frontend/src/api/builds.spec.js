import { getMyBuilds, getGalleryBuilds, createBuild, updateBuild, deleteBuild } from './builds';
import apiClient from './client';

jest.mock('./client');

describe('builds api', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('getMyBuilds', () => {
    it('should call the correct endpoint', async () => {
      apiClient.get.mockResolvedValue({});
      await getMyBuilds();
      expect(apiClient.get).toHaveBeenCalledWith('/builds');
    });
  });

  describe('getGalleryBuilds', () => {
    it('should call the correct endpoint', async () => {
      apiClient.get.mockResolvedValue({});
      await getGalleryBuilds();
      expect(apiClient.get).toHaveBeenCalledWith('/builds/gallery');
    });
  });

  describe('createBuild', () => {
    it('should call the correct endpoint with the correct data', async () => {
      apiClient.post.mockResolvedValue({});
      const buildData = { name: 'Test Build' };
      await createBuild(buildData);
      expect(apiClient.post).toHaveBeenCalledWith('/builds', buildData);
    });
  });

  describe('updateBuild', () => {
    it('should call the correct endpoint with the correct data', async () => {
      apiClient.patch.mockResolvedValue({});
      const buildData = { name: 'Updated Build' };
      await updateBuild(1, buildData);
      expect(apiClient.patch).toHaveBeenCalledWith('/builds/1', buildData);
    });
  });

  describe('deleteBuild', () => {
    it('should call the correct endpoint', async () => {
      apiClient.delete.mockResolvedValue({});
      await deleteBuild(1);
      expect(apiClient.delete).toHaveBeenCalledWith('/builds/1');
    });
  });
});
