const pool = require('../../../config/db');

const getAttendanceByDate = async (school_id, date) => {
  const { rows } = await pool.query(
    `SELECT sa.*, 
            st.first_name, st.last_name, st.staff_no, st.role, st.department
     FROM staff_attendance sa
     JOIN staff st ON st.id = sa.staff_id
     WHERE sa.school_id = $1 AND sa.attendance_date = $2
     ORDER BY st.last_name ASC`,
    [school_id, date]
  );
  return rows;
};

const getAttendanceByStaff = async (staff_id, from, to) => {
  const { rows } = await pool.query(
    `SELECT * FROM staff_attendance 
     WHERE staff_id = $1 
     AND attendance_date BETWEEN $2 AND $3
     ORDER BY attendance_date DESC`,
    [staff_id, from, to]
  );
  return rows;
};

const markAttendance = async (data) => {
  const { school_id, staff_id, attendance_date, status, note, recorded_by } = data;
  const { rows } = await pool.query(
    `INSERT INTO staff_attendance (school_id, staff_id, attendance_date, status, note, recorded_by)
     VALUES ($1, $2, $3, $4, $5, $6)
     ON CONFLICT (staff_id, attendance_date)
     DO UPDATE SET status = $4, note = $5, recorded_by = $6
     RETURNING *`,
    [school_id, staff_id, attendance_date, status, note, recorded_by]
  );
  return rows[0];
};

const bulkMarkAttendance = async (records) => {
  const results = [];
  for (const record of records) {
    const row = await markAttendance(record);
    results.push(row);
  }
  return results;
};

module.exports = {
  getAttendanceByDate,
  getAttendanceByStaff,
  markAttendance,
  bulkMarkAttendance,
};