import apiClient from './client';

export const getUserProfile = async () => {
  const response = await apiClient.get('/users/me');
  return response.data;
};

export const updateUserProfile = async (profileData) => {
  const response = await apiClient.patch('/users/me', profileData);
  return response.data;
};

export const changePassword = async (currentPassword, newPassword) => {
  const response = await apiClient.patch('/users/me/password', {
    currentPassword,
    newPassword,
  });
  return response.data;
};

export const updateMarketingPreference = async (marketing) => {
  const response = await apiClient.patch('/users/me/marketing', {
    marketing,
  });
  return response.data;
};

export const deleteAccount = async () => {
  const response = await apiClient.delete('/users/me');
  return response.data;
};