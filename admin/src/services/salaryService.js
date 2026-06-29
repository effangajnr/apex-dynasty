import api from './api'

const salaryService = {
  getAll:    (school_id, status) => api.get('/salary',              { params: { school_id, status } }),
  getById:   (id)                => api.get(`/salary/${id}`),
  getByStaff:(staff_id)          => api.get(`/salary/staff/${staff_id}`),
  create:    (data)              => api.post('/salary',              data),
  update:    (id, data)          => api.put(`/salary/${id}`,         data),
  approve:   (id)                => api.patch(`/salary/${id}/approve`),
  pay:       (id)                => api.patch(`/salary/${id}/pay`),
  delete:    (id)                => api.delete(`/salary/${id}`),
}

export default salaryService