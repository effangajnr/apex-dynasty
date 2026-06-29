const { getAllCategories, getCategoryById, createCategory, updateCategory, deleteCategory } = require('./feeCategories.model');

const fetchAllCategories = async (school_id) => {
  return await getAllCategories(school_id);
};

const fetchCategoryById = async (id) => {
  const category = await getCategoryById(id);
  if (!category) throw new Error('Fee category not found');
  return category;
};

const addCategory = async (data) => {
  return await createCategory(data);
};

const editCategory = async (id, data) => {
  const category = await getCategoryById(id);
  if (!category) throw new Error('Fee category not found');
  return await updateCategory(id, data);
};

const removeCategory = async (id) => {
  const category = await getCategoryById(id);
  if (!category) throw new Error('Fee category not found');
  await deleteCategory(id);
};

module.exports = { fetchAllCategories, fetchCategoryById, addCategory, editCategory, removeCategory };