const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { findUserByEmail, updateLastLogin } = require('./auth.model');

const login = async (email, password) => {
  const user = await findUserByEmail(email);
  if (!user) throw new Error('Invalid email or password');

  const isMatch = await bcrypt.compare(password, user.password_hash);
  if (!isMatch) throw new Error('Invalid email or password');

  await updateLastLogin(user.id);

  const token = jwt.sign(
    { id: user.id, role: user.role, school_id: user.school_id },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN }
  );

  return {
    token,
    user: {
      id:        user.id,
      full_name: user.full_name,
      email:     user.email,
      role:      user.role,
      school_id: user.school_id,
    },
  };
};

module.exports = { login };