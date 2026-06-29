import api from './api'

const attendanceService = {
  // Student attendance
  getStudentByClassDate: (class_id, date) =>
    api.get('/attendance/students/class', { params: { class_id, date } }),

  getStudentByStudent: (student_id, from, to) =>
    api.get(`/attendance/students/student/${student_id}`, { params: { from, to } }),

  markStudentSingle: (data) =>
    api.post('/attendance/students/single', data),

  markStudentBulk: (data) =>
    api.post('/attendance/students/bulk', data),

  // Staff attendance
  getStaffByDate: (school_id, date) =>
    api.get('/attendance/staff', { params: { school_id, date } }),

  getStaffByStaff: (staff_id, from, to) =>
    api.get(`/attendance/staff/staff/${staff_id}`, { params: { from, to } }),

  markStaffSingle: (data) =>
    api.post('/attendance/staff/single', data),

  markStaffBulk: (data) =>
    api.post('/attendance/staff/bulk', data),
}

export default attendanceService