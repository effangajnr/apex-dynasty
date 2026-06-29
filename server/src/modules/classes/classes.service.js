const { getAllClasses, getClassById, createClass, updateClass, deleteClass } = require('./classes.model');

const fetchAllClasses = async (school_id) => {
  return await getAllClasses(school_id);
};

const fetchClassById = async (id) => {
  const cls = await getClassById(id);
  if (!cls) throw new Error('Class not found');
  return cls;
};

const addClass = async (data) => {
  return await createClass(data);
};

const editClass = async (id, data) => {
  const cls = await getClassById(id);
  if (!cls) throw new Error('Class not found');
  return await updateClass(id, data);
};

const removeClass = async (id) => {
  const cls = await getClassById(id);
  if (!cls) throw new Error('Class not found');
  await deleteClass(id);
};

module.exports = { fetchAllClasses, fetchClassById, addClass, editClass, removeClass };