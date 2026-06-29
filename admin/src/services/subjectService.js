import api from './api'

const subjectService = {
  getAll:  (school_id) => api.get('/subjects', { params: { school_id } }),
  getById: (id)        => api.get(`/subjects/${id}`),
  create:  (data)      => api.post('/subjects', data),
  update:  (id, data)  => api.put(`/subjects/${id}`, data),
  delete:  (id)        => api.delete(`/subjects/${id}`),
}

export default subjectService