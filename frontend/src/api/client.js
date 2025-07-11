import axios from 'axios';
import { DevSettings } from 'react-native';
import authStorage from '../utils/authStorage';

const apiClient = axios.create({
  baseURL: 'http://192.168.15.107:3000',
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
    if (error.response?.status === 401 && originalRequest.headers['Authorization']) {
      await authStorage.removeToken();
      // We can't use the useAuth hook here, so we'll have to reload the app
      // to trigger the navigation change.
      // In a more complex app, we might use a global event emitter.
      DevSettings.reload();
    }
    return Promise.reject(error);
  },
);

export default apiClient;
