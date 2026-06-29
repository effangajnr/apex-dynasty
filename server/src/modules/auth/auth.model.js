const pool = require('../../config/db');

const findUserByEmail = async (email) => {
  const { rows } = await pool.query(
    'SELECT * FROM users WHERE email = $1 AND is_active = TRUE',
    [email]
  );
  return rows[0];
};

const updateLastLogin = async (id) => {
  await pool.query(
    'UPDATE users SET last_login_at = NOW() WHERE id = $1',
    [id]
  );
};

module.exports = { findUserByEmail, updateLastLogin };