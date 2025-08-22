import authStorage from './authStorage';
import * as SecureStore from 'expo-secure-store';

// Mock expo-secure-store
jest.mock('expo-secure-store');

describe('authStorage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('storeToken', () => {
    it('stores token successfully', async () => {
      const token = 'test-token';
      SecureStore.setItemAsync.mockResolvedValue();

      await authStorage.storeToken(token);

      expect(SecureStore.setItemAsync).toHaveBeenCalledWith('authToken', token);
    });

    it('handles error when storing token', async () => {
      const token = 'test-token';
      const error = new Error('Storage error');
      SecureStore.setItemAsync.mockRejectedValue(error);
      
      await authStorage.storeToken(token);

      // Should handle error silently without console logging
    });
  });

  describe('getToken', () => {
    it('retrieves token successfully', async () => {
      const token = 'stored-token';
      SecureStore.getItemAsync.mockResolvedValue(token);

      const result = await authStorage.getToken();

      expect(SecureStore.getItemAsync).toHaveBeenCalledWith('authToken');
      expect(result).toBe(token);
    });

    it('returns null when no token exists', async () => {
      SecureStore.getItemAsync.mockResolvedValue(null);

      const result = await authStorage.getToken();

      expect(result).toBeNull();
    });

    it('handles error when getting token', async () => {
      const error = new Error('Retrieval error');
      SecureStore.getItemAsync.mockRejectedValue(error);
      
      const result = await authStorage.getToken();

      // Should handle error silently without console logging
      expect(result).toBeUndefined();
    });
  });

  describe('removeToken', () => {
    it('removes token successfully', async () => {
      SecureStore.deleteItemAsync.mockResolvedValue();

      await authStorage.removeToken();

      expect(SecureStore.deleteItemAsync).toHaveBeenCalledWith('authToken');
    });

    it('handles error when removing token', async () => {
      const error = new Error('Removal error');
      SecureStore.deleteItemAsync.mockRejectedValue(error);
      
      await authStorage.removeToken();

      // Should handle error silently without console logging
    });
  });
});