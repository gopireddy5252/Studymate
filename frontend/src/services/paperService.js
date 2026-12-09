import api from './api';

export const paperService = {
  async listPapers(filters = {}) {
    const { data } = await api.get('/papers', { params: filters });
    return data.data;
  },

  async getPaperDetail(paperId) {
    const { data } = await api.get(`/papers/${paperId}`);
    return data.data;
  },

  async contributePaper(formData) {
    const { data } = await api.post('/papers/contributions', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return data.data;
  },

  async getMyContributions() {
    const { data } = await api.get('/papers/contributions/mine');
    return data.data;
  },
};
