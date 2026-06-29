const { fetchAllSubjects, fetchSubjectById, addSubject, editSubject, removeSubject } = require('./subjects.service');

const getAllSubjects = async (req, res, next) => {
  try {
    const { school_id } = req.query;
    const subjects = await fetchAllSubjects(school_id);
    res.status(200).json({ success: true, data: subjects });
  } catch (err) {
    next(err);
  }
};

const getSubjectById = async (req, res, next) => {
  try {
    const subject = await fetchSubjectById(req.params.id);
    res.status(200).json({ success: true, data: subject });
  } catch (err) {
    next(err);
  }
};

const createSubject = async (req, res, next) => {
  try {
    const subject = await addSubject(req.body);
    res.status(201).json({ success: true, data: subject });
  } catch (err) {
    next(err);
  }
};

const updateSubject = async (req, res, next) => {
  try {
    const subject = await editSubject(req.params.id, req.body);
    res.status(200).json({ success: true, data: subject });
  } catch (err) {
    next(err);
  }
};

const deleteSubject = async (req, res, next) => {
  try {
    await removeSubject(req.params.id);
    res.status(200).json({ success: true, message: 'Subject deleted successfully' });
  } catch (err) {
    next(err);
  }
};

module.exports = { getAllSubjects, getSubjectById, createSubject, updateSubject, deleteSubject };