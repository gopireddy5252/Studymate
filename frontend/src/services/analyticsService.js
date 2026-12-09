import api from './api';

export const analyticsService = {
  async getExamProbability(subjectId = 1, universityId = null) {
    const params = { subjectId };
    if (universityId) params.universityId = universityId;
    const { data } = await api.get('/analytics/exam-probability', { params });
    return data.data;
  },
};
