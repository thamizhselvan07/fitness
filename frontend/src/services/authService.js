import api from './api';

// Helper function to get CSRF token from cookie
const getCSRFTokenFromCookie = () => {
  const name = 'csrftoken';
  const match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
  return match ? match[2] : null;
};

export const authService = {
  // Fetch CSRF token first
  initCSRF: async () => {
    try {
      await api.get('/auth/csrf/');
      // Wait a moment for cookie to be set
      return new Promise(resolve => setTimeout(resolve, 100));
    } catch (err) {
      console.warn('CSRF endpoint error:', err.message);
    }
  },

  login: async (username, password) => {
    // Ensure CSRF cookie is set before login
    await authService.initCSRF();
    
    // Verify CSRF token is in cookie
    const csrfToken = getCSRFTokenFromCookie();
    console.log('CSRF token available:', !!csrfToken);
    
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