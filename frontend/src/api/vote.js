import apiClient from './client';
import Toast from '../components/Shared/Toast';

export const voteAPI = {
  toggleVote: async (buildId) => {
    try {
      const response = await apiClient.post(`/builds/${buildId}/vote`);
      return response.data;
    } catch (error) {
      // Handle different error scenarios with user-friendly messages
      if (error.response) {
        const status = error.response.status;
        const message = error.response.data?.message;
        
        switch (status) {
          case 404:
            Toast.show('Build no longer available', 'error');
            break;
          case 429:
            Toast.show('Please wait before voting again', 'error');
            break;
          case 500:
            Toast.show('Server error, please try again', 'error');
            break;
          default:
            Toast.show(message || 'Unable to vote, please try again', 'error');
        }
      } else if (error.request) {
        // Network error
        Toast.show('No internet connection, please try again', 'error');
      } else {
        // Something else went wrong
        Toast.show('Unable to vote, please try again', 'error');
      }
      
      throw error;
    }
  },
};

export default voteAPI;