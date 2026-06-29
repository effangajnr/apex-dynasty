import api from './api'

const admissionService = {
  getAll:  (school_id, status) => api.get('/admissions',             { params: { school_id, status } }),
  getById: (id)                => api.get(`/admissions/${id}`),
  create:  (data)              => api.post('/admissions',             data),
  review:  (id, status)        => api.patch(`/admissions/${id}/review`, { status }),
  delete:  (id)                => api.delete(`/admissions/${id}`),
}

export default admissionService