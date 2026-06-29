import api from './api'

const resultService = {
  getByStudent: (student_id, academic_year, term) =>
    api.get(`/results/student/${student_id}`, { params: { academic_year, term } }),

  getByClass: (class_id, academic_year, term) =>
    api.get('/results/class', { params: { class_id, academic_year, term } }),

  create:     (data) => api.post('/results', data),
  createBulk: (data) => api.post('/results/bulk', data),
  delete:     (id)   => api.delete(`/results/${id}`),
}

export default resultService