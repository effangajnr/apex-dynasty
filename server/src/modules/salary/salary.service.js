const { getAllVouchers, getVoucherById, getVouchersByStaff, createVoucher, updateVoucher, approveVoucher, markVoucherPaid, deleteVoucher } = require('./salary.model');

const fetchAllVouchers = async (school_id, status) => {
  return await getAllVouchers(school_id, status);
};

const fetchVoucherById = async (id) => {
  const voucher = await getVoucherById(id);
  if (!voucher) throw new Error('Salary voucher not found');
  return voucher;
};

const fetchVouchersByStaff = async (staff_id) => {
  return await getVouchersByStaff(staff_id);
};

const addVoucher = async (data) => {
  return await createVoucher(data);
};

const editVoucher = async (id, data) => {
  const voucher = await getVoucherById(id);
  if (!voucher) throw new Error('Salary voucher not found');
  if (voucher.status !== 'pending') throw new Error('Only pending vouchers can be edited');
  return await updateVoucher(id, data);
};

const approveSalaryVoucher = async (id, approved_by) => {
  const voucher = await getVoucherById(id);
  if (!voucher) throw new Error('Salary voucher not found');
  if (voucher.status !== 'pending') throw new Error('Only pending vouchers can be approved');
  return await approveVoucher(id, approved_by);
};

const paySalaryVoucher = async (id) => {
  const voucher = await getVoucherById(id);
  if (!voucher) throw new Error('Salary voucher not found');
  if (voucher.status !== 'approved') throw new Error('Only approved vouchers can be marked as paid');
  return await markVoucherPaid(id);
};

const removeVoucher = async (id) => {
  const voucher = await getVoucherById(id);
  if (!voucher) throw new Error('Salary voucher not found');
  if (voucher.status !== 'pending') throw new Error('Only pending vouchers can be deleted');
  await deleteVoucher(id);
};

module.exports = {
  fetchAllVouchers,
  fetchVoucherById,
  fetchVouchersByStaff,
  addVoucher,
  editVoucher,
  approveSalaryVoucher,
  paySalaryVoucher,
  removeVoucher,
};