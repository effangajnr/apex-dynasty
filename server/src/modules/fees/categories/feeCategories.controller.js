const { fetchAllCategories, fetchCategoryById, addCategory, editCategory, removeCategory } = require('./feeCategories.service');

const getAllCategories = async (req, res, next) => {
  try {
    const { school_id } = req.query;
    const categories = await fetchAllCategories(school_id);
    res.status(200).json({ success: true, data: categories });
  } catch (err) {
    next(err);
  }
};

const getCategoryById = async (req, res, next) => {
  try {
    const category = await fetchCategoryById(req.params.id);
    res.status(200).json({ success: true, data: category });
  } catch (err) {
    next(err);
  }
};

const createCategory = async (req, res, next) => {
  try {
    const category = await addCategory(req.body);
    res.status(201).json({ success: true, data: category });
  } catch (err) {
    next(err);
  }
};

const updateCategory = async (req, res, next) => {
  try {
    const category = await editCategory(req.params.id, req.body);
    res.status(200).json({ success: true, data: category });
  } catch (err) {
    next(err);
  }
};

const deleteCategory = async (req, res, next) => {
  try {
    await removeCategory(req.params.id);
    res.status(200).json({ success: true, message: 'Fee category deleted successfully' });
  } catch (err) {
    next(err);
  }
};

module.exports = { getAllCategories, getCategoryById, createCategory, updateCategory, deleteCategory };