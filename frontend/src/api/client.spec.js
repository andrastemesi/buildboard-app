import MockAdapter from 'axios-mock-adapter';
import apiClient from './client';
import authStorage from '../utils/authStorage';

// Mock authStorage
jest.mock('../utils/authStorage');

// Mock react-native DevSettings
const mockDevSettings = {
  reload: jest.fn(),
};

jest.mock('react-native', () => ({
  DevSettings: mockDevSettings,
}));

describe('apiClient', () => {
  let mock;

  beforeEach(() => {
    mock = new MockAdapter(apiClient);
    jest.clearAllMocks();
  });

  afterEach(() => {
    mock.restore();
  });

  it('should have the correct baseURL', () => {
    expect(apiClient.defaults.baseURL).toBe('http://192.168.178.27:3000');
  });

  describe('request interceptor', () => {
    it('should add Authorization header if token exists', async () => {
      const token = 'test-token';
      authStorage.getToken.mockResolvedValue(token);

      mock.onGet('/test').reply(200);

      await apiClient.get('/test');

      expect(mock.history.get[0].headers.Authorization).toBe(`Bearer ${token}`);
    });

    it('should not add Authorization header if token does not exist', async () => {
      authStorage.getToken.mockResolvedValue(null);

      mock.onGet('/test').reply(200);

      await apiClient.get('/test');

      expect(mock.history.get[0].headers.Authorization).toBeUndefined();
    });
  });

  describe('response interceptor', () => {
    it('should not do anything for successful responses', async () => {
      mock.onGet('/test').reply(200, { data: 'success' });

      const response = await apiClient.get('/test');

      expect(response.status).toBe(200);
      expect(response.data).toEqual({ data: 'success' });
    });


    it('should not remove token or reload on other errors', async () => {
      authStorage.getToken.mockResolvedValue('test-token');
      mock.onGet('/test').reply(500);

      try {
        await apiClient.get('/test');
      } catch (error) {
        // Error is expected
      }

      expect(authStorage.removeToken).not.toHaveBeenCalled();
      expect(mockDevSettings.reload).not.toHaveBeenCalled();
    });

    it('should not remove token or reload on 401 error without Authorization header', async () => {
      // Don't set a token, so no Authorization header will be sent
      authStorage.getToken.mockResolvedValue(null);
      mock.onGet('/test').reply(401);

      try {
        await apiClient.get('/test');
      } catch (error) {
        // Error is expected
      }

      expect(authStorage.removeToken).not.toHaveBeenCalled();
      expect(mockDevSettings.reload).not.toHaveBeenCalled();
    });
  });
});