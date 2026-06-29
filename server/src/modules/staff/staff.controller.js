const { fetchAllStaff, fetchStaffById, addStaff, editStaff, removeStaff } = require('./staff.service');

const getAllStaff = async (req, res, next) => {
  try {
    const { school_id } = req.query;
    const staff = await fetchAllStaff(school_id);
    res.status(200).json({ success: true, data: staff });
  } catch (err) {
    next(err);
  }
};

const getStaffById = async (req, res, next) => {
  try {
    const staff = await fetchStaffById(req.params.id);
    res.status(200).json({ success: true, data: staff });
  } catch (err) {
    next(err);
  }
};

const createStaff = async (req, res, next) => {
  try {
    const photo_url = req.file ? `/uploads/staff/${req.file.filename}` : null;
    const staff = await addStaff({ ...req.body, photo_url });
    res.status(201).json({ success: true, data: staff });
  } catch (err) {
    next(err);
  }
};

const updateStaff = async (req, res, next) => {
  try {
    const photo_url = req.file ? `/uploads/staff/${req.file.filename}` : req.body.photo_url;
    const staff = await editStaff(req.params.id, { ...req.body, photo_url });
    res.status(200).json({ success: true, data: staff });
  } catch (err) {
    next(err);
  }
};

const deleteStaff = async (req, res, next) => {
  try {
    await removeStaff(req.params.id);
    res.status(200).json({ success: true, message: 'Staff deleted successfully' });
  } catch (err) {
    next(err);
  }
};

module.exports = { getAllStaff, getStaffById, createStaff, updateStaff, deleteStaff };