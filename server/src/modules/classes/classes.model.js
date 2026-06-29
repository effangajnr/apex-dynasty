const pool = require('../../config/db');

const getAllClasses = async (school_id) => {
  const { rows } = await pool.query(
    'SELECT * FROM classes WHERE school_id = $1 ORDER BY name ASC',
    [school_id]
  );
  return rows;
};

const getClassById = async (id) => {
  const { rows } = await pool.query(
    'SELECT * FROM classes WHERE id = $1',
    [id]
  );
  return rows[0];
};

const createClass = async (data) => {
  const { school_id, name, arm, level, capacity } = data;
  const { rows } = await pool.query(
    `INSERT INTO classes (school_id, name, arm, level, capacity)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [school_id, name, arm, level, capacity]
  );
  return rows[0];
};

const updateClass = async (id, data) => {
  const { name, arm, level, capacity } = data;
  const { rows } = await pool.query(
    `UPDATE classes SET name = $1, arm = $2, level = $3, capacity = $4
     WHERE id = $5
     RETURNING *`,
    [name, arm, level, capacity, id]
  );
  return rows[0];
};

const deleteClass = async (id) => {
  await pool.query('DELETE FROM classes WHERE id = $1', [id]);
};

module.exports = { getAllClasses, getClassById, createClass, updateClass, deleteClass };