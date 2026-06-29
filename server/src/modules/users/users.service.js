const bcrypt = require('bcryptjs');
const { getAllUsers, getUserById, getUserByEmail, createUser, updateUser, updatePassword, deleteUser } = require('./users.model');

const fetchAllUsers = async () => {
  return await getAllUsers();
};

const fetchUserById = async (id) => {
  const user = await getUserById(id);
  if (!user) throw new Error('User not found');
  return user;
};

const addUser = async (data) => {
  const existing = await getUserByEmail(data.email);
  if (existing) throw new Error('Email already exists');

  const password_hash = await bcrypt.hash(data.password, 10);
  return await createUser({ ...data, password_hash });
};

const editUser = async (id, data) => {
  const user = await getUserById(id);
  if (!user) throw new Error('User not found');

  if (data.email !== user.email) {
    const existing = await getUserByEmail(data.email);
    if (existing) throw new Error('Email already exists');
  }

  return await updateUser(id, data);
};

const changePassword = async (id, data) => {
  const { current_password, new_password } = data;
  const user = await getUserById(id);
  if (!user) throw new Error('User not found');

  const fullUser = await require('./users.model').getUserByEmail(user.email);
  const isMatch = await bcrypt.compare(current_password, fullUser.password_hash);
  if (!isMatch) throw new Error('Current password is incorrect');

  const password_hash = await bcrypt.hash(new_password, 10);
  await updatePassword(id, password_hash);
};

const removeUser = async (id) => {
  const user = await getUserById(id);
  if (!user) throw new Error('User not found');
  await deleteUser(id);
};

module.exports = { fetchAllUsers, fetchUserById, addUser, editUser, changePassword, removeUser };