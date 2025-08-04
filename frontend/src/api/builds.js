import apiClient from './client';

const endpoint = '/builds';

export const getMyBuilds = () => apiClient.get(endpoint);

export const getGalleryBuilds = (sort = 'newest', limit = 10, cursor = null) => {
  const params = new URLSearchParams({
    sort,
    limit: limit.toString()
  });
  
  if (cursor) {
    params.append('cursor', cursor.toString());
  }
  
  return apiClient.get(`${endpoint}/gallery?${params}`);
};

export const createBuild = (buildData) => apiClient.post(endpoint, buildData);

export const updateBuild = (id, buildData) => apiClient.patch(`${endpoint}/${id}`, buildData);

export const deleteBuild = (id) => apiClient.delete(`${endpoint}/${id}`);
