import api from './api'

const timetableService = {
  getByClass:   (class_id)   => api.get('/timetable',              { params: { class_id } }),
  getByTeacher: (teacher_id) => api.get(`/timetable/teacher/${teacher_id}`),
  create:       (data)       => api.post('/timetable',              data),
  update:       (id, data)   => api.put(`/timetable/${id}`,         data),
  delete:       (id)         => api.delete(`/timetable/${id}`),
  clear:        (class_id)   => api.delete('/timetable/clear',     { params: { class_id } }),
}

export default timetableService