import api from './api';

export const aiService = {
  // Status
  getStatus: async () => {
    const response = await api.get('/ai/status/');
    return response.data;
  },

  // Traffic Prediction
  trainTrafficModel: async () => {
    const response = await api.get('/ai/train/traffic/');
    return response.data;
  },

  predictTraffic: async (day, batch, month) => {
    const response = await api.get('/ai/predict/traffic/', {
      params: { day, batch, month }
    });
    return response.data;
  },

  // Churn Prediction
  trainChurnModel: async () => {
    const response = await api.get('/ai/train/churn/');
    return response.data;
  },

  predictChurn: async (attendance, routine, months) => {
    const response = await api.get('/ai/predict/churn/', {
      params: { attendance, routine, months }
    });
    return response.data;
  },

  // Workout Generation
  generateWorkout: async (goal, experience, traffic_level) => {
    const response = await api.post('/ai/generate/workout/', {
      goal,
      experience,
      traffic_level
    });
    return response.data;
  },

  // Routine Modification
  modifyRoutine: async (request, current_plan) => {
    const response = await api.post('/ai/routine/modify/', {
      request,
      current_plan
    });
    return response.data;
  }
};