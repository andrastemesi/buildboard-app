import apiClient from './client';

const endpoint = '/users';

export const getUserBuilds = (userId) => apiClient.get(`${endpoint}/${userId}/builds`);