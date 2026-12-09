import api from './api';

export const homeService = {
  async getHealth() {
    const { data } = await api.get('/health');
    return data.data;
  },

  async getSummary() {
    const { data } = await api.get('/home/summary');
    return data.data;
  },

  async search(query, category = 'ALL') {
    const { data } = await api.get('/home/search', {
      params: { query, category },
    });
    return data.data;
  },
};
