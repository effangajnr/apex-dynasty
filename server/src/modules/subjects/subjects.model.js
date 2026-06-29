const pool = require('../../config/db');

const getAllSubjects = async (school_id) => {
  const { rows } = await pool.query(
    'SELECT * FROM subjects WHERE school_id = $1 ORDER BY name ASC',
    [school_id]
  );
  return rows;
};

const getSubjectById = async (id) => {
  const { rows } = await pool.query(
    'SELECT * FROM subjects WHERE id = $1',
    [id]
  );
  return rows[0];
};

const createSubject = async (data) => {
  const { school_id, code, name, category } = data;
  const { rows } = await pool.query(
    `INSERT INTO subjects (school_id, code, name, category)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [school_id, code, name, category]
  );
  return rows[0];
};

const updateSubject = async (id, data) => {
  const { code, name, category } = data;
  const { rows } = await pool.query(
    `UPDATE subjects SET code = $1, name = $2, category = $3
     WHERE id = $4
     RETURNING *`,
    [code, name, category, id]
  );
  return rows[0];
};

const deleteSubject = async (id) => {
  await pool.query('DELETE FROM subjects WHERE id = $1', [id]);
};

module.exports = { getAllSubjects, getSubjectById, createSubject, updateSubject, deleteSubject };