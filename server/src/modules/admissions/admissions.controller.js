const { fetchAllAdmissions, fetchAdmissionById, addAdmission, reviewAdmission: reviewAdmissionService, removeAdmission } = require('./admissions.service');

const getAllAdmissions = async (req, res, next) => {
  try {
    const { school_id, status } = req.query;
    const admissions = await fetchAllAdmissions(school_id, status);
    res.status(200).json({ success: true, data: admissions });
  } catch (err) {
    next(err);
  }
};

const getAdmissionById = async (req, res, next) => {
  try {
    const admission = await fetchAdmissionById(req.params.id);
    res.status(200).json({ success: true, data: admission });
  } catch (err) {
    next(err);
  }
};

const createAdmission = async (req, res, next) => {
  try {
    const admission = await addAdmission(req.body);
    res.status(201).json({ success: true, data: admission });
  } catch (err) {
    next(err);
  }
};

const reviewAdmission = async (req, res, next) => {
  try {
    const { status } = req.body;
    const admission = await reviewAdmissionService(req.params.id, status, req.user.id);
    res.status(200).json({ success: true, data: admission });
  } catch (err) {
    next(err);
  }
};

const deleteAdmission = async (req, res, next) => {
  try {
    await removeAdmission(req.params.id);
    res.status(200).json({ success: true, message: 'Admission deleted successfully' });
  } catch (err) {
    next(err);
  }
};

module.exports = { getAllAdmissions, getAdmissionById, createAdmission, reviewAdmission, deleteAdmission };