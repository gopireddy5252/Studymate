import api from './api';

export const authService = {
  async register(payload) {
    const { data } = await api.post('/auth/register', payload);
    return data.data;
  },

  async login(payload) {
    const { data } = await api.post('/auth/login', payload);
    return data.data;
  },

  async getProfile() {
    const { data } = await api.get('/student/profile');
    return data.data;
  },

  async updateProfile(payload) {
    const { data } = await api.put('/student/profile', payload);
    return data.data;
  },
};
