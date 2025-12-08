import api from './api';

export const routineService = {
  createRequest: async (requestData) => {
    const response = await api.post('/routine/create/', requestData);
    return response.data;
  },

  getAllRequests: async () => {
    const response = await api.get('/routine/all/');
    return response.data;
  },

  resolveRequest: async (requestId, reply) => {
    const response = await api.put(`/routine/resolve/${requestId}/`, { reply });
    return response.data;
  }
};