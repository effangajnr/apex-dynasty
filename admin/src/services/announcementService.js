import api from './api'

const announcementService = {
  getAll:  (school_id) => api.get('/announcements',        { params: { school_id } }),
  getById: (id)        => api.get(`/announcements/${id}`),
  create:  (data)      => api.post('/announcements',        data),
  update:  (id, data)  => api.put(`/announcements/${id}`,   data),
  delete:  (id)        => api.delete(`/announcements/${id}`),
}

export default announcementService