const { fetchAllParents, fetchParentById, addParent, editParent, removeParent } = require('./parents.service');

const getAllParents = async (req, res, next) => {
  try {
    const { school_id } = req.query;
    const parents = await fetchAllParents(school_id);
    res.status(200).json({ success: true, data: parents });
  } catch (err) {
    next(err);
  }
};

const getParentById = async (req, res, next) => {
  try {
    const parent = await fetchParentById(req.params.id);
    res.status(200).json({ success: true, data: parent });
  } catch (err) {
    next(err);
  }
};

const createParent = async (req, res, next) => {
  try {
    const parent = await addParent(req.body);
    res.status(201).json({ success: true, data: parent });
  } catch (err) {
    next(err);
  }
};

const updateParent = async (req, res, next) => {
  try {
    const parent = await editParent(req.params.id, req.body);
    res.status(200).json({ success: true, data: parent });
  } catch (err) {
    next(err);
  }
};

const deleteParent = async (req, res, next) => {
  try {
    await removeParent(req.params.id);
    res.status(200).json({ success: true, message: 'Parent deleted successfully' });
  } catch (err) {
    next(err);
  }
};

module.exports = { getAllParents, getParentById, createParent, updateParent, deleteParent };