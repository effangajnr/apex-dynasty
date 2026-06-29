const { fetchAllVouchers, fetchVoucherById, fetchVouchersByStaff, addVoucher, editVoucher, approveSalaryVoucher, paySalaryVoucher, removeVoucher } = require('./salary.service');

const getAllVouchers = async (req, res, next) => {
  try {
    const { school_id, status } = req.query;
    const vouchers = await fetchAllVouchers(school_id, status);
    res.status(200).json({ success: true, data: vouchers });
  } catch (err) {
    next(err);
  }
};

const getVoucherById = async (req, res, next) => {
  try {
    const voucher = await fetchVoucherById(req.params.id);
    res.status(200).json({ success: true, data: voucher });
  } catch (err) {
    next(err);
  }
};

const getVouchersByStaff = async (req, res, next) => {
  try {
    const vouchers = await fetchVouchersByStaff(req.params.staff_id);
    res.status(200).json({ success: true, data: vouchers });
  } catch (err) {
    next(err);
  }
};

const createVoucher = async (req, res, next) => {
  try {
    const voucher = await addVoucher(req.body);
    res.status(201).json({ success: true, data: voucher });
  } catch (err) {
    next(err);
  }
};

const updateVoucher = async (req, res, next) => {
  try {
    const voucher = await editVoucher(req.params.id, req.body);
    res.status(200).json({ success: true, data: voucher });
  } catch (err) {
    next(err);
  }
};

const approveVoucher = async (req, res, next) => {
  try {
    const voucher = await approveSalaryVoucher(req.params.id, req.user.id);
    res.status(200).json({ success: true, data: voucher });
  } catch (err) {
    next(err);
  }
};

const payVoucher = async (req, res, next) => {
  try {
    const voucher = await paySalaryVoucher(req.params.id);
    res.status(200).json({ success: true, data: voucher });
  } catch (err) {
    next(err);
  }
};

const deleteVoucher = async (req, res, next) => {
  try {
    await removeVoucher(req.params.id);
    res.status(200).json({ success: true, message: 'Salary voucher deleted successfully' });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getAllVouchers,
  getVoucherById,
  getVouchersByStaff,
  createVoucher,
  updateVoucher,
  approveVoucher,
  payVoucher,
  deleteVoucher,
};