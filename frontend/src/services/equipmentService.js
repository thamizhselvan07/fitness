import api from './api';

export const equipmentService = {
  addEquipment: async (equipmentData) => {
    const response = await api.post('/equipment/add/', equipmentData);
    return response.data;
  },

  getAllEquipment: async () => {
    const response = await api.get('/equipment/all/');
    return response.data;
  },

  logUsage: async (usageData) => {
    const response = await api.post('/equipment/usage/log/', usageData);
    return response.data;
  },

  getUsageData: async () => {
    const response = await api.get('/equipment/usage/data/');
    return response.data;
  }
};