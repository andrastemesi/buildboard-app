import axios from 'axios';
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

export default apiClient;
