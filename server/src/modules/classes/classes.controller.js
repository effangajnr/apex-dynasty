const { fetchAllClasses, fetchClassById, addClass, editClass, removeClass } = require('./classes.service');

const getAllClasses = async (req, res, next) => {
  try {
    const { school_id } = req.query;
    const classes = await fetchAllClasses(school_id);
    res.status(200).json({ success: true, data: classes });
  } catch (err) {
    next(err);
  }
};

const getClassById = async (req, res, next) => {
  try {
    const cls = await fetchClassById(req.params.id);
    res.status(200).json({ success: true, data: cls });
  } catch (err) {
    next(err);
  }
};

const createClass = async (req, res, next) => {
  try {
    const cls = await addClass(req.body);
    res.status(201).json({ success: true, data: cls });
  } catch (err) {
    next(err);
  }
};

const updateClass = async (req, res, next) => {
  try {
    const cls = await editClass(req.params.id, req.body);
    res.status(200).json({ success: true, data: cls });
  } catch (err) {
    next(err);
  }
};

const deleteClass = async (req, res, next) => {
  try {
    await removeClass(req.params.id);
    res.status(200).json({ success: true, message: 'Class deleted successfully' });
  } catch (err) {
    next(err);
  }
};

module.exports = { getAllClasses, getClassById, createClass, updateClass, deleteClass };