const pool = require('../../config/db');

const getTimetableByClass = async (class_id) => {
  const { rows } = await pool.query(
    `SELECT t.*,
            s.name AS subject_name, s.code AS subject_code,
            st.first_name AS teacher_first_name, st.last_name AS teacher_last_name,
            st.staff_no
     FROM timetable_entries t
     JOIN subjects s ON s.id = t.subject_id
     LEFT JOIN staff st ON st.id = t.teacher_id
     WHERE t.class_id = $1
     ORDER BY
       CASE t.day_of_week
         WHEN 'Monday'    THEN 1
         WHEN 'Tuesday'   THEN 2
         WHEN 'Wednesday' THEN 3
         WHEN 'Thursday'  THEN 4
         WHEN 'Friday'    THEN 5
       END,
       t.start_time ASC`,
    [class_id]
  );
  return rows;
};

const getTimetableByTeacher = async (teacher_id) => {
  const { rows } = await pool.query(
    `SELECT t.*,
            s.name AS subject_name, s.code AS subject_code,
            c.name AS class_name, c.arm AS class_arm
     FROM timetable_entries t
     JOIN subjects s ON s.id = t.subject_id
     JOIN classes c ON c.id = t.class_id
     WHERE t.teacher_id = $1
     ORDER BY
       CASE t.day_of_week
         WHEN 'Monday'    THEN 1
         WHEN 'Tuesday'   THEN 2
         WHEN 'Wednesday' THEN 3
         WHEN 'Thursday'  THEN 4
         WHEN 'Friday'    THEN 5
       END,
       t.start_time ASC`,
    [teacher_id]
  );
  return rows;
};

const getTimetableEntryById = async (id) => {
  const { rows } = await pool.query(
    'SELECT * FROM timetable_entries WHERE id = $1',
    [id]
  );
  return rows[0];
};

const createTimetableEntry = async (data) => {
  const { school_id, class_id, subject_id, teacher_id, day_of_week, start_time, end_time, room } = data;
  const { rows } = await pool.query(
    `INSERT INTO timetable_entries
      (school_id, class_id, subject_id, teacher_id, day_of_week, start_time, end_time, room)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
     RETURNING *`,
    [school_id, class_id, subject_id, teacher_id, day_of_week, start_time, end_time, room]
  );
  return rows[0];
};

const updateTimetableEntry = async (id, data) => {
  const { subject_id, teacher_id, day_of_week, start_time, end_time, room } = data;
  const { rows } = await pool.query(
    `UPDATE timetable_entries
     SET subject_id = $1, teacher_id = $2, day_of_week = $3,
         start_time = $4, end_time = $5, room = $6
     WHERE id = $7
     RETURNING *`,
    [subject_id, teacher_id, day_of_week, start_time, end_time, room, id]
  );
  return rows[0];
};

const deleteTimetableEntry = async (id) => {
  await pool.query('DELETE FROM timetable_entries WHERE id = $1', [id]);
};

const clearTimetableByClass = async (class_id) => {
  await pool.query('DELETE FROM timetable_entries WHERE class_id = $1', [class_id]);
};

module.exports = {
  getTimetableByClass,
  getTimetableByTeacher,
  getTimetableEntryById,
  createTimetableEntry,
  updateTimetableEntry,
  deleteTimetableEntry,
  clearTimetableByClass,
};