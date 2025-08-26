import { deleteAccount } from './user';
import apiClient from './client';

jest.mock('./client');

const mockedApiClient = apiClient;

describe('User API - deleteAccount', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should delete account successfully', async () => {
    const expectedResponse = { message: 'Account deleted successfully' };
    mockedApiClient.delete.mockResolvedValue({ data: expectedResponse });

    const result = await deleteAccount();

    expect(result).toEqual(expectedResponse);
    expect(mockedApiClient.delete).toHaveBeenCalledWith('/users/me');
    expect(mockedApiClient.delete).toHaveBeenCalledTimes(1);
  });

  it('should handle API error when deleting account', async () => {
    const errorMessage = 'Failed to delete account';
    mockedApiClient.delete.mockRejectedValue(new Error(errorMessage));

    await expect(deleteAccount()).rejects.toThrow(errorMessage);
    expect(mockedApiClient.delete).toHaveBeenCalledWith('/users/me');
  });

  it('should handle 401 unauthorized error', async () => {
    const unauthorizedError = {
      response: {
        status: 401,
        data: { message: 'Unauthorized' }
      }
    };
    mockedApiClient.delete.mockRejectedValue(unauthorizedError);

    await expect(deleteAccount()).rejects.toEqual(unauthorizedError);
    expect(mockedApiClient.delete).toHaveBeenCalledWith('/users/me');
  });

  it('should handle 404 not found error', async () => {
    const notFoundError = {
      response: {
        status: 404,
        data: { message: 'User not found' }
      }
    };
    mockedApiClient.delete.mockRejectedValue(notFoundError);

    await expect(deleteAccount()).rejects.toEqual(notFoundError);
    expect(mockedApiClient.delete).toHaveBeenCalledWith('/users/me');
  });

  it('should handle network error', async () => {
    const networkError = new Error('Network Error');
    networkError.code = 'NETWORK_ERROR';
    mockedApiClient.delete.mockRejectedValue(networkError);

    await expect(deleteAccount()).rejects.toThrow('Network Error');
    expect(mockedApiClient.delete).toHaveBeenCalledWith('/users/me');
  });

  it('should use DELETE HTTP method', async () => {
    const expectedResponse = { message: 'Account deleted successfully' };
    mockedApiClient.delete.mockResolvedValue({ data: expectedResponse });

    await deleteAccount();

    expect(mockedApiClient.delete).toHaveBeenCalledWith('/users/me');
    expect(mockedApiClient.get).not.toHaveBeenCalled();
    expect(mockedApiClient.post).not.toHaveBeenCalled();
    expect(mockedApiClient.patch).not.toHaveBeenCalled();
  });

  it('should return response data directly', async () => {
    const responseData = { message: 'Account deleted successfully', timestamp: '2024-01-01T00:00:00Z' };
    const apiResponse = { 
      data: responseData,
      status: 200,
      statusText: 'OK'
    };
    mockedApiClient.delete.mockResolvedValue(apiResponse);

    const result = await deleteAccount();

    expect(result).toBe(responseData);
    expect(result).not.toBe(apiResponse);
  });
});