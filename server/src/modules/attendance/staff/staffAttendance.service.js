const { getAttendanceByDate, getAttendanceByStaff, markAttendance, bulkMarkAttendance } = require('./staffAttendance.model');

const fetchAttendanceByDate = async (school_id, date) => {
  if (!school_id || !date) throw new Error('School and date are required');
  return await getAttendanceByDate(school_id, date);
};

const fetchAttendanceByStaff = async (staff_id, from, to) => {
  if (!staff_id || !from || !to) throw new Error('Staff, from and to dates are required');
  return await getAttendanceByStaff(staff_id, from, to);
};

const markSingleAttendance = async (data) => {
  return await markAttendance(data);
};

const markBulkAttendance = async (records) => {
  if (!records || !records.length) throw new Error('No attendance records provided');
  return await bulkMarkAttendance(records);
};

module.exports = {
  fetchAttendanceByDate,
  fetchAttendanceByStaff,
  markSingleAttendance,
  markBulkAttendance,
};