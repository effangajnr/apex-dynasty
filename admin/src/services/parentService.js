import api from './api'

const parentService = {
  getAll:  (school_id) => api.get('/parents',        { params: { school_id } }),
  getById: (id)        => api.get(`/parents/${id}`),
  create:  (data)      => api.post('/parents',        data),
  update:  (id, data)  => api.put(`/parents/${id}`,   data),
  delete:  (id)        => api.delete(`/parents/${id}`),
}

export default parentService