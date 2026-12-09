import api from './api';

export const bookService = {
  async discoverBooks({ query = '', subjectId = null, includeOnline = true } = {}) {
    const params = { includeOnline };
    if (query) params.query = query;
    if (subjectId) params.subjectId = subjectId;
    const { data } = await api.get('/books', { params });
    return data.data;
  },
};
