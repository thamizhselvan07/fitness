import api from './api';

const dietService = {
    getCurrentDiet: async (username) => {
        try {
            const response = await api.get(`/diet/current/?username=${username}`);
            return response.data;
        } catch (error) {
            throw error;
        }
    },

    generateDietPlan: async (username) => {
        try {
            const response = await api.post('/diet/generate/', { username });
            return response.data;
        } catch (error) {
            throw error;
        }
    },

    logMeal: async (formData) => {
        try {
            const response = await api.post('/diet/log/', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            return response.data;
        } catch (error) {
            throw error;
        }
    }
};

export default dietService;
