import api from './api';

export const noticeService = {
  createNotice: async (noticeData) => {
    const response = await api.post('/notices/create/', noticeData);
    return response.data;
  },

  getAllNotices: async () => {
    const response = await api.get('/notices/all/');
    return response.data;
  },

  deleteNotice: async (noticeId) => {
    const response = await api.delete(`/notices/delete/${noticeId}/`);
    return response.data;
  }
};