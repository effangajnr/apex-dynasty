import api from './api'

const settingService = {
  get:  (school_id) => api.get('/settings', { params: { school_id } }),
  save: (data)      => api.post('/settings', data),
}

export default settingService