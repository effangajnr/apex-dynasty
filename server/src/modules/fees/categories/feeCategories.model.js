const pool = require('../../../config/db');

const getAllCategories = async (school_id) => {
  const { rows } = await pool.query(
    'SELECT * FROM fee_categories WHERE school_id = $1 ORDER BY name ASC',
    [school_id]
  );
  return rows;
};

const getCategoryById = async (id) => {
  const { rows } = await pool.query(
    'SELECT * FROM fee_categories WHERE id = $1',
    [id]
  );
  return rows[0];
};

const createCategory = async (data) => {
  const { school_id, name, description } = data;
  const { rows } = await pool.query(
    `INSERT INTO fee_categories (school_id, name, description)
     VALUES ($1, $2, $3)
     RETURNING *`,
    [school_id, name, description]
  );
  return rows[0];
};

const updateCategory = async (id, data) => {
  const { name, description } = data;
  const { rows } = await pool.query(
    `UPDATE fee_categories SET name = $1, description = $2
     WHERE id = $3
     RETURNING *`,
    [name, description, id]
  );
  return rows[0];
};

const deleteCategory = async (id) => {
  await pool.query('DELETE FROM fee_categories WHERE id = $1', [id]);
};

module.exports = { getAllCategories, getCategoryById, createCategory, updateCategory, deleteCategory };