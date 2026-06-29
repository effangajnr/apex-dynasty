const { fetchAllAssignments, fetchAssignmentById, fetchAssignmentsByStudent, addAssignment, addBulkAssignments, removeAssignment } = require('./feeAssignments.service');

const getAllAssignments = async (req, res, next) => {
  try {
    const { school_id, status } = req.query;
    const assignments = await fetchAllAssignments(school_id, status);
    res.status(200).json({ success: true, data: assignments });
  } catch (err) {
    next(err);
  }
};

const getAssignmentById = async (req, res, next) => {
  try {
    const assignment = await fetchAssignmentById(req.params.id);
    res.status(200).json({ success: true, data: assignment });
  } catch (err) {
    next(err);
  }
};

const getAssignmentsByStudent = async (req, res, next) => {
  try {
    const assignments = await fetchAssignmentsByStudent(req.params.student_id);
    res.status(200).json({ success: true, data: assignments });
  } catch (err) {
    next(err);
  }
};

const createAssignment = async (req, res, next) => {
  try {
    const assignment = await addAssignment(req.body);
    res.status(201).json({ success: true, data: assignment });
  } catch (err) {
    next(err);
  }
};

const createBulkAssignments = async (req, res, next) => {
  try {
    const { records } = req.body;
    const assignments = await addBulkAssignments(records);
    res.status(201).json({ success: true, data: assignments });
  } catch (err) {
    next(err);
  }
};

const deleteAssignment = async (req, res, next) => {
  try {
    await removeAssignment(req.params.id);
    res.status(200).json({ success: true, message: 'Fee assignment deleted successfully' });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getAllAssignments,
  getAssignmentById,
  getAssignmentsByStudent,
  createAssignment,
  createBulkAssignments,
  deleteAssignment,
};