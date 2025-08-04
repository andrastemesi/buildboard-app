import { login, register } from './auth';
import apiClient from './client';

jest.mock('./client');

describe('auth api', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('login', () => {
    it('should call the login endpoint with the correct credentials', async () => {
      apiClient.post.mockResolvedValue({ data: { access_token: 'test-token' } });
      await login('test@example.com', 'password123');
      expect(apiClient.post).toHaveBeenCalledWith('/auth/login', {
        email: 'test@example.com',
        password: 'password123',
      });
    });
  });

  describe('register', () => {
    it('should call the register endpoint with the correct credentials', async () => {
      apiClient.post.mockResolvedValue({});
      await register('test@example.com', 'password123');
      expect(apiClient.post).toHaveBeenCalledWith('/auth/register', {
        email: 'test@example.com',
        password: 'password123',
      });
    });
  });
});
