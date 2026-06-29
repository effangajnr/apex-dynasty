import api from './api'

const staffService = {
  getAll:   (school_id) => api.get('/staff', { params: { school_id } }),
  getById:  (id)        => api.get(`/staff/${id}`),
  create:   (data)      => api.post('/staff', data),
  update:   (id, data)  => api.put(`/staff/${id}`, data),
  delete:   (id)        => api.delete(`/staff/${id}`),
}

export default staffService