import apiClient from './client';

const endpoint = '/builds';

export const getMyBuilds = () => apiClient.get(endpoint);

export const getGalleryBuilds = () => apiClient.get(`${endpoint}/gallery`);

export const createBuild = (buildData) => apiClient.post(endpoint, buildData);

export const updateBuild = (id, buildData) => apiClient.patch(`${endpoint}/${id}`, buildData);

export const deleteBuild = (id) => apiClient.delete(`${endpoint}/${id}`);
