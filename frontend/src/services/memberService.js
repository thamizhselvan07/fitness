import api from './api';

export const memberService = {
  createMember: async (memberData) => {
    const response = await api.post('/members/create/', memberData);
    return response.data;
  },

  getAllMembers: async () => {
    const response = await api.get('/members/all/');
    return response.data;
  },

  getMemberById: async (id) => {
    const response = await api.get(`/members/${id}/`);
    return response.data;
  },

  updateMember: async (id, memberData) => {
    const response = await api.put(`/members/update/${id}/`, memberData);
    return response.data;
  },

  deleteMember: async (id) => {
    const response = await api.delete(`/members/delete/${id}/`);
    return response.data;
  }
};