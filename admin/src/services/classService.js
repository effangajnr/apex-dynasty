import api from './api'

const classService = {
  getAll:  (school_id) => api.get('/classes', { params: { school_id } }),
  getById: (id)        => api.get(`/classes/${id}`),
  create:  (data)      => api.post('/classes', data),
  update:  (id, data)  => api.put(`/classes/${id}`, data),
  delete:  (id)        => api.delete(`/classes/${id}`),
}

export default classService