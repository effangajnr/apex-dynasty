const { fetchResultsByStudent, fetchResultsByClass, addResult, addBulkResults, removeResult } = require('./results.service');

const getResultsByStudent = async (req, res, next) => {
  try {
    const { academic_year, term } = req.query;
    const results = await fetchResultsByStudent(req.params.student_id, academic_year, term);
    res.status(200).json({ success: true, data: results });
  } catch (err) {
    next(err);
  }
};

const getResultsByClass = async (req, res, next) => {
  try {
    const { class_id, academic_year, term } = req.query;
    const results = await fetchResultsByClass(class_id, academic_year, term);
    res.status(200).json({ success: true, data: results });
  } catch (err) {
    next(err);
  }
};

const createResult = async (req, res, next) => {
  try {
    const result = await addResult(req.body);
    res.status(201).json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
};

const createBulkResults = async (req, res, next) => {
  try {
    const { records } = req.body;
    const results = await addBulkResults(records);
    res.status(201).json({ success: true, data: results });
  } catch (err) {
    next(err);
  }
};

const deleteResult = async (req, res, next) => {
  try {
    await removeResult(req.params.id);
    res.status(200).json({ success: true, message: 'Result deleted successfully' });
  } catch (err) {
    next(err);
  }
};

module.exports = { getResultsByStudent, getResultsByClass, createResult, createBulkResults, deleteResult };