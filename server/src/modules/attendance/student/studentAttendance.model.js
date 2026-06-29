const pool = require('../../../config/db');

const getAttendanceByClassAndDate = async (class_id, date) => {
  const { rows } = await pool.query(
    `SELECT a.*, 
            s.first_name, s.last_name, s.admission_no
     FROM attendance a
     JOIN students s ON s.id = a.student_id
     WHERE a.class_id = $1 AND a.attendance_date = $2
     ORDER BY s.last_name ASC`,
    [class_id, date]
  );
  return rows;
};

const getAttendanceByStudent = async (student_id, from, to) => {
  const { rows } = await pool.query(
    `SELECT a.*, 
            c.name AS class_name, c.arm AS class_arm
     FROM attendance a
     JOIN classes c ON c.id = a.class_id
     WHERE a.student_id = $1 
     AND a.attendance_date BETWEEN $2 AND $3
     ORDER BY a.attendance_date DESC`,
    [student_id, from, to]
  );
  return rows;
};

const markAttendance = async (data) => {
  const { school_id, student_id, class_id, attendance_date, status, note, recorded_by } = data;
  const { rows } = await pool.query(
    `INSERT INTO attendance (school_id, student_id, class_id, attendance_date, status, note, recorded_by)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     ON CONFLICT (student_id, attendance_date)
     DO UPDATE SET status = $5, note = $6, recorded_by = $7
     RETURNING *`,
    [school_id, student_id, class_id, attendance_date, status, note, recorded_by]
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
  getAttendanceByClassAndDate,
  getAttendanceByStudent,
  markAttendance,
  bulkMarkAttendance,
};