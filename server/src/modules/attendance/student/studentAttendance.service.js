const { getAttendanceByClassAndDate, getAttendanceByStudent, markAttendance, bulkMarkAttendance } = require('./studentAttendance.model');

const fetchAttendanceByClassAndDate = async (class_id, date) => {
  if (!class_id || !date) throw new Error('Class and date are required');
  return await getAttendanceByClassAndDate(class_id, date);
};

const fetchAttendanceByStudent = async (student_id, from, to) => {
  if (!student_id || !from || !to) throw new Error('Student, from and to dates are required');
  return await getAttendanceByStudent(student_id, from, to);
};

const markSingleAttendance = async (data) => {
  return await markAttendance(data);
};

const markBulkAttendance = async (records) => {
  if (!records || !records.length) throw new Error('No attendance records provided');
  return await bulkMarkAttendance(records);
};

module.exports = {
  fetchAttendanceByClassAndDate,
  fetchAttendanceByStudent,
  markSingleAttendance,
  markBulkAttendance,
};