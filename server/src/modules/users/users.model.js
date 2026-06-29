const pool = require('../../config/db');

const getAllUsers = async () => {
  const { rows } = await pool.query(
    `SELECT id, full_name, email, role, school_id, is_active, last_login_at, created_at 
     FROM users 
     ORDER BY created_at DESC`
  );
  return rows;
};

const getUserById = async (id) => {
  const { rows } = await pool.query(
    `SELECT id, full_name, email, role, school_id, is_active, last_login_at, created_at 
     FROM users 
     WHERE id = $1`,
    [id]
  );
  return rows[0];
};

const getUserByEmail = async (email) => {
  const { rows } = await pool.query(
    'SELECT * FROM users WHERE email = $1',
    [email]
  );
  return rows[0];
};

const createUser = async (data) => {
  const { full_name, email, password_hash, role, school_id } = data;
  const { rows } = await pool.query(
    `INSERT INTO users (full_name, email, password_hash, role, school_id)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING id, full_name, email, role, school_id, is_active, created_at`,
    [full_name, email, password_hash, role, school_id]
  );
  return rows[0];
};

const updateUser = async (id, data) => {
  const { full_name, email, role, school_id, is_active } = data;
  const { rows } = await pool.query(
    `UPDATE users 
     SET full_name = $1, email = $2, role = $3, school_id = $4, is_active = $5
     WHERE id = $6
     RETURNING id, full_name, email, role, school_id, is_active, created_at`,
    [full_name, email, role, school_id, is_active, id]
  );
  return rows[0];
};

const updatePassword = async (id, password_hash) => {
  await pool.query(
    'UPDATE users SET password_hash = $1 WHERE id = $2',
    [password_hash, id]
  );
};

const deleteUser = async (id) => {
  await pool.query('DELETE FROM users WHERE id = $1', [id]);
};

module.exports = { getAllUsers, getUserById, getUserByEmail, createUser, updateUser, updatePassword, deleteUser };