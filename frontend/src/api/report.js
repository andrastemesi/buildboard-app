import apiClient from './client';

export const reportAPI = {
  toggleReport: async (buildId) => {
    try {
      const response = await apiClient.post(`/builds/${buildId}/report`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  reportUser: async (userId) => {
    try {
      const response = await apiClient.post(`/users/${userId}/report`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};

export default reportAPI; 