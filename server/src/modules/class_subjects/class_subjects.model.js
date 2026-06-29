const pool = require('../../config/db');

const getSubjectsByClass = async (class_id) => {
  const { rows } = await pool.query(
    `SELECT cs.*, 
            s.name AS subject_name, s.code AS subject_code,
            st.first_name AS teacher_first_name, st.last_name AS teacher_last_name,
            st.staff_no
     FROM class_subjects cs
     JOIN subjects s ON s.id = cs.subject_id
     LEFT JOIN staff st ON st.id = cs.teacher_id
     WHERE cs.class_id = $1
     ORDER BY s.name ASC`,
    [class_id]
  );
  return rows;
};

const assignSubjectToClass = async (data) => {
  const { class_id, subject_id, teacher_id } = data;
  const { rows } = await pool.query(
    `INSERT INTO class_subjects (class_id, subject_id, teacher_id)
     VALUES ($1, $2, $3)
     ON CONFLICT (class_id, subject_id) 
     DO UPDATE SET teacher_id = $3
     RETURNING *`,
    [class_id, subject_id, teacher_id]
  );
  return rows[0];
};

const removeSubjectFromClass = async (class_id, subject_id) => {
  await pool.query(
    'DELETE FROM class_subjects WHERE class_id = $1 AND subject_id = $2',
    [class_id, subject_id]
  );
};

const updateTeacherForSubject = async (class_id, subject_id, teacher_id) => {
  const { rows } = await pool.query(
    `UPDATE class_subjects SET teacher_id = $1
     WHERE class_id = $2 AND subject_id = $3
     RETURNING *`,
    [teacher_id, class_id, subject_id]
  );
  return rows[0];
};

module.exports = { getSubjectsByClass, assignSubjectToClass, removeSubjectFromClass, updateTeacherForSubject };