const pool = require('../../config/db');

const getAllVouchers = async (school_id, status) => {
  let query = `
    SELECT sv.*,
           st.first_name, st.last_name, st.staff_no, st.role, st.department,
           u.full_name AS approved_by_name
     FROM salary_vouchers sv
     JOIN staff st ON st.id = sv.staff_id
     LEFT JOIN users u ON u.id = sv.approved_by
     WHERE sv.school_id = $1
  `;
  const params = [school_id];
  if (status) {
    query += ` AND sv.status = $2`;
    params.push(status);
  }
  query += ` ORDER BY sv.created_at DESC`;
  const { rows } = await pool.query(query, params);
  return rows;
};

const getVoucherById = async (id) => {
  const { rows } = await pool.query(
    `SELECT sv.*,
            st.first_name, st.last_name, st.staff_no, st.role, st.department,
            u.full_name AS approved_by_name
     FROM salary_vouchers sv
     JOIN staff st ON st.id = sv.staff_id
     LEFT JOIN users u ON u.id = sv.approved_by
     WHERE sv.id = $1`,
    [id]
  );
  return rows[0];
};

const getVouchersByStaff = async (staff_id) => {
  const { rows } = await pool.query(
    `SELECT * FROM salary_vouchers
     WHERE staff_id = $1
     ORDER BY year DESC, created_at DESC`,
    [staff_id]
  );
  return rows;
};

const generateVoucherNo = async (school_id) => {
  const { rows } = await pool.query(
    'SELECT COUNT(*) FROM salary_vouchers WHERE school_id = $1',
    [school_id]
  );
  const count = parseInt(rows[0].count) + 1;
  const date = new Date();
  const yy = date.getFullYear().toString().slice(-2);
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  return `SAL/${yy}${mm}/${String(count).padStart(4, '0')}`;
};

const createVoucher = async (data) => {
  const { school_id, staff_id, month, year, basic_salary, allowances, deductions, payment_method, payment_date, note } = data;
  const voucher_no = await generateVoucherNo(school_id);
  const { rows } = await pool.query(
    `INSERT INTO salary_vouchers
      (school_id, staff_id, voucher_no, month, year, basic_salary, allowances, deductions, payment_method, payment_date, note)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
     RETURNING *`,
    [school_id, staff_id, voucher_no, month, year, basic_salary, allowances || 0, deductions || 0, payment_method, payment_date, note]
  );
  return rows[0];
};

const updateVoucher = async (id, data) => {
  const { basic_salary, allowances, deductions, payment_method, payment_date, note } = data;
  const { rows } = await pool.query(
    `UPDATE salary_vouchers
     SET basic_salary = $1, allowances = $2, deductions = $3,
         payment_method = $4, payment_date = $5, note = $6
     WHERE id = $7
     RETURNING *`,
    [basic_salary, allowances || 0, deductions || 0, payment_method, payment_date, note, id]
  );
  return rows[0];
};

const approveVoucher = async (id, approved_by) => {
  const { rows } = await pool.query(
    `UPDATE salary_vouchers
     SET status = 'approved', approved_by = $1
     WHERE id = $2
     RETURNING *`,
    [approved_by, id]
  );
  return rows[0];
};

const markVoucherPaid = async (id) => {
  const { rows } = await pool.query(
    `UPDATE salary_vouchers
     SET status = 'paid', payment_date = CURRENT_DATE
     WHERE id = $1
     RETURNING *`,
    [id]
  );
  return rows[0];
};

const deleteVoucher = async (id) => {
  await pool.query('DELETE FROM salary_vouchers WHERE id = $1', [id]);
};

module.exports = {
  getAllVouchers,
  getVoucherById,
  getVouchersByStaff,
  createVoucher,
  updateVoucher,
  approveVoucher,
  markVoucherPaid,
  deleteVoucher,
};