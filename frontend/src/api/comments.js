import apiClient from './client';

export const commentsAPI = {
  getComments: async (buildId) => {
    try {
      const response = await apiClient.get(`/builds/${buildId}/comments`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  createComment: async (buildId, content) => {
    try {
      const response = await apiClient.post(`/builds/${buildId}/comments`, {
        content: content.trim()
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  deleteComment: async (commentId) => {
    try {
      const response = await apiClient.delete(`/builds/0/comments/${commentId}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  reportComment: async (commentId) => {
    try {
      const response = await apiClient.post(`/builds/0/comments/${commentId}/report`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  reportUser: async (reportedUserId) => {
    try {
      const response = await apiClient.post(`/builds/0/comments/report-user/${reportedUserId}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};

export default commentsAPI;