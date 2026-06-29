const { getAllParents, getParentById, createParent, updateParent, deleteParent } = require('./parents.model');

const fetchAllParents = async (school_id) => {
  return await getAllParents(school_id);
};

const fetchParentById = async (id) => {
  const parent = await getParentById(id);
  if (!parent) throw new Error('Parent not found');
  return parent;
};

const addParent = async (data) => {
  return await createParent(data);
};

const editParent = async (id, data) => {
  const parent = await getParentById(id);
  if (!parent) throw new Error('Parent not found');
  return await updateParent(id, data);
};

const removeParent = async (id) => {
  const parent = await getParentById(id);
  if (!parent) throw new Error('Parent not found');
  await deleteParent(id);
};

module.exports = { fetchAllParents, fetchParentById, addParent, editParent, removeParent };