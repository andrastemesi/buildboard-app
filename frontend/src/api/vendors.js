import client from './client';

export const fetchVendors = async () => {
  const response = await client.get('/vendors');
  return response.data;
};

export const fetchVendorScores = async () => {
  const response = await client.get('/vendors/scores');
  return response.data;
};

export const submitVendorReview = async (vendorId, rating) => {
  const response = await client.post(`/vendors/${vendorId}/review`, { rating });
  return response.data;
};

export const deleteVendorReview = async (vendorId) => {
  const response = await client.delete(`/vendors/${vendorId}/review`);
  return response.data;
};