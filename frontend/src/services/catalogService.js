import api from './api';

export const catalogService = {
  async getUniversities() {
    const { data } = await api.get('/universities');
    return data.data;
  },

  async getPrograms(universityId) {
    const { data } = await api.get(`/catalog/universities/${universityId}/programs`);
    return data.data;
  },

  async getBranches(programId) {
    const { data } = await api.get(`/catalog/programs/${programId}/branches`);
    return data.data;
  },

  async getRegulations(universityId) {
    const { data } = await api.get(`/catalog/universities/${universityId}/regulations`);
    return data.data;
  },

  async getSemesters() {
    const { data } = await api.get('/catalog/semesters');
    return data.data;
  },

  async getOfferings(filters = {}) {
    const { data } = await api.get('/catalog/offerings', { params: filters });
    return data.data;
  },

  async getSyllabus(offeringId) {
    const { data } = await api.get(`/catalog/offerings/${offeringId}/syllabus`);
    return data.data;
  },
};
