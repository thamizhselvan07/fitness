import api from './api';

export const workoutService = {
  saveWorkoutPlan: async (workoutData) => {
    const response = await api.post('/workout/save/', workoutData);
    return response.data;
  },

  getMemberWorkouts: async (memberId) => {
    const response = await api.get(`/workout/member/${memberId}/`);
    return response.data;
  },

  getLatestWorkout: async (memberId) => {
    const response = await api.get(`/workout/latest/${memberId}/`);
    return response.data;
  }
};