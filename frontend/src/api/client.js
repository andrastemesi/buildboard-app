import axios from 'axios';
import { DevSettings } from 'react-native';
import authStorage from '../utils/authStorage';
import { handleTokenExpiry } from '../utils/authEvents';

const apiClient = axios.create({
  baseURL: 'http://192.168.178.27:3000',
});

apiClient.interceptors.request.use(
  async (config) => {
    const token = await authStorage.getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    // Check if it's a 401 and if the request was authenticated
    // But don't auto-logout for password change requests (user might have put in wrong current password)
    const isPasswordChangeRequest = originalRequest.url?.includes('/users/me/password');
    
    if (error.response?.status === 401 && originalRequest.headers['Authorization'] && !isPasswordChangeRequest) {
      // Call the logout function to clear all auth state
      await handleTokenExpiry();
    }
    return Promise.reject(error);
  },
);

export default apiClient;
