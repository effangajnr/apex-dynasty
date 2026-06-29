import api from './api'

const schoolService = {
  getAll:    ()           => api.get('/schools'),
  getById:   (id)         => api.get(`/schools/${id}`),
  create:    (data)       => api.post('/schools', data),
  update:    (id, data)   => api.put(`/schools/${id}`, data),
  delete:    (id)         => api.delete(`/schools/${id}`),
}

export default schoolService