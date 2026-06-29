import api from './api'

const studentService = {
  getAll: (school_id) => api.get('/students', { params: { school_id } }),
  getById: (id) => api.get(`/students/${id}`),
  create: (data) => api.post('/students', data),
  update: (id, data) => api.put(`/students/${id}`, data),
  delete: (id) => api.delete(`/students/${id}`),
  promote: (data) => api.post('/students/promote', data),
  graduate: (data) => api.post('/students/graduate', data),
}

export default studentService