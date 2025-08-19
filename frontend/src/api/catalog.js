import apiClient from './client';

const getCases = (search = '') => apiClient.get(`/cases?search=${search}`);
const getPcbs = (search = '') => apiClient.get(`/pcbs?search=${search}`);
const getPlates = (search = '') => apiClient.get(`/plates?search=${search}`);
const getSwitches = (search = '') => apiClient.get(`/switches?search=${search}`);
const getKeycaps = (search = '') => apiClient.get(`/keycaps?search=${search}`);
const getStabilizers = (search = '') => apiClient.get(`/stabilizers?search=${search}`);
const getSuggestedTags = (components) => apiClient.post('/builds/suggested-tags', components);

export default {
  getCases,
  getPcbs,
  getPlates,
  getSwitches,
  getKeycaps,
  getStabilizers,
  getSuggestedTags,
};
