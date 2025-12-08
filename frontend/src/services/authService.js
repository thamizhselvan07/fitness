import api from './api';

export const authService = {
  login: async (username, password) => {
    // Ensure CSRF cookie is set before login
    try {
      await api.get('/auth/csrf/');
    } catch (err) {
      // ignore errors - csrf endpoint may 404 if not configured
    }
    const response = await api.post('/auth/login/', { username, password });
    return response.data;
  },

  logout: async () => {
    const response = await api.post('/auth/logout/');
    return response.data;
  },

  getCSRFToken: async () => {
    const response = await api.get('/auth/csrf/');
    return response.data;
  }
};