const pool = require('../../config/db');

const getAllSchools = async () => {
  const { rows } = await pool.query('SELECT * FROM schools ORDER BY id ASC');
  return rows;
};

const getSchoolById = async (id) => {
  const { rows } = await pool.query('SELECT * FROM schools WHERE id = $1', [id]);
  return rows[0];
};

const updateSchool = async (id, data) => {
  const { name, address, phone, email, logo_url } = data;
  const { rows } = await pool.query(
    `UPDATE schools 
     SET name = $1, address = $2, phone = $3, email = $4, logo_url = $5
     WHERE id = $6 
     RETURNING *`,
    [name, address, phone, email, logo_url, id]
  );
  return rows[0];
};

module.exports = { getAllSchools, getSchoolById, updateSchool };