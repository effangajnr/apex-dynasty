const pool = require('../../config/db');

const getAllParents = async (school_id) => {
  const { rows } = await pool.query(
    'SELECT * FROM parents WHERE school_id = $1 ORDER BY last_name ASC',
    [school_id]
  );
  return rows;
};

const getParentById = async (id) => {
  const { rows } = await pool.query(
    'SELECT * FROM parents WHERE id = $1',
    [id]
  );
  return rows[0];
};

const createParent = async (data) => {
  const { school_id, first_name, last_name, relationship, phone, email, occupation, address } = data;
  const { rows } = await pool.query(
    `INSERT INTO parents (school_id, first_name, last_name, relationship, phone, email, occupation, address)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
     RETURNING *`,
    [school_id, first_name, last_name, relationship, phone, email, occupation, address]
  );
  return rows[0];
};

const updateParent = async (id, data) => {
  const { first_name, last_name, relationship, phone, email, occupation, address } = data;
  const { rows } = await pool.query(
    `UPDATE parents 
     SET first_name = $1, last_name = $2, relationship = $3, phone = $4, 
         email = $5, occupation = $6, address = $7
     WHERE id = $8
     RETURNING *`,
    [first_name, last_name, relationship, phone, email, occupation, address, id]
  );
  return rows[0];
};

const deleteParent = async (id) => {
  await pool.query('DELETE FROM parents WHERE id = $1', [id]);
};

module.exports = { getAllParents, getParentById, createParent, updateParent, deleteParent };