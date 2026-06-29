const pool = require('../../config/db');

const getResultsByStudent = async (student_id, academic_year, term) => {
  const { rows } = await pool.query(
    `SELECT r.*, 
            s.name AS subject_name, s.code AS subject_code
     FROM results r
     JOIN subjects s ON s.id = r.subject_id
     WHERE r.student_id = $1 AND r.academic_year = $2 AND r.term = $3
     ORDER BY s.name ASC`,
    [student_id, academic_year, term]
  );
  return rows;
};

const getResultsByClass = async (class_id, academic_year, term) => {
  const { rows } = await pool.query(
    `SELECT r.*, 
            st.first_name, st.last_name, st.admission_no,
            s.name AS subject_name, s.code AS subject_code
     FROM results r
     JOIN students st ON st.id = r.student_id
     JOIN subjects s ON s.id = r.subject_id
     WHERE r.class_id = $1 AND r.academic_year = $2 AND r.term = $3
     ORDER BY st.last_name ASC, s.name ASC`,
    [class_id, academic_year, term]
  );
  return rows;
};

const createResult = async (data) => {
  const { school_id, student_id, class_id, subject_id, academic_year, term, ca_score, exam_score, grade, remark } = data;
  const { rows } = await pool.query(
    `INSERT INTO results 
      (school_id, student_id, class_id, subject_id, academic_year, term, ca_score, exam_score, grade, remark)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
     ON CONFLICT (student_id, subject_id, academic_year, term)
     DO UPDATE SET ca_score = $7, exam_score = $8, grade = $9, remark = $10
     RETURNING *`,
    [school_id, student_id, class_id, subject_id, academic_year, term, ca_score, exam_score, grade, remark]
  );
  return rows[0];
};

const bulkCreateResults = async (records) => {
  const results = [];
  for (const record of records) {
    const row = await createResult(record);
    results.push(row);
  }
  return results;
};

const deleteResult = async (id) => {
  await pool.query('DELETE FROM results WHERE id = $1', [id]);
};

module.exports = { getResultsByStudent, getResultsByClass, createResult, bulkCreateResults, deleteResult };