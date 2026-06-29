const pool = require('../../../config/db');

const getAllPayments = async (school_id) => {
  const { rows } = await pool.query(
    `SELECT fp.*,
            fi.amount_due, fi.amount_paid, fi.status,
            s.first_name, s.last_name, s.admission_no, s.current_class_id,
            c.name AS class_name, c.arm AS class_arm,
            fc.name AS category_name
     FROM fee_payments fp
     JOIN fee_invoices fi ON fi.id = fp.invoice_id
     JOIN students s ON s.id = fi.student_id
     LEFT JOIN classes c ON c.id = s.current_class_id
     JOIN fee_structures fs ON fs.id = fi.fee_structure_id
     LEFT JOIN fee_categories fc ON fc.id = fs.fee_category_id
     WHERE fi.school_id = $1
     ORDER BY fp.created_at DESC`,
    [school_id]
  );
  return rows;
};

const getPaymentById = async (id) => {
  const { rows } = await pool.query(
    `SELECT fp.*,
            fi.amount_due, fi.amount_paid, fi.status,
            s.first_name, s.last_name, s.admission_no, s.current_class_id,
            c.name AS class_name, c.arm AS class_arm,
            fc.name AS category_name
     FROM fee_payments fp
     JOIN fee_invoices fi ON fi.id = fp.invoice_id
     JOIN students s ON s.id = fi.student_id
     LEFT JOIN classes c ON c.id = s.current_class_id
     JOIN fee_structures fs ON fs.id = fi.fee_structure_id
     LEFT JOIN fee_categories fc ON fc.id = fs.fee_category_id
     WHERE fp.id = $1`,
    [id]
  );
  return rows[0];
};

const getPaymentsByInvoice = async (invoice_id) => {
  const { rows } = await pool.query(
    `SELECT * FROM fee_payments 
     WHERE invoice_id = $1
     ORDER BY paid_on DESC`,
    [invoice_id]
  );
  return rows;
};

const getPaymentsByStudent = async (student_id) => {
  const { rows } = await pool.query(
    `SELECT fp.*,
            fi.academic_year, fi.term, fi.amount_due,
            fc.name AS category_name
     FROM fee_payments fp
     JOIN fee_invoices fi ON fi.id = fp.invoice_id
     JOIN fee_structures fs ON fs.id = fi.fee_structure_id
     LEFT JOIN fee_categories fc ON fc.id = fs.fee_category_id
     WHERE fi.student_id = $1
     ORDER BY fp.paid_on DESC`,
    [student_id]
  );
  return rows;
};

const generateReceiptNo = async () => {
  const { rows } = await pool.query(
    'SELECT COUNT(*) FROM fee_payments'
  );
  const count = parseInt(rows[0].count) + 1;
  const date = new Date();
  const yy = date.getFullYear().toString().slice(-2);
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  return `RCP/${yy}${mm}/${String(count).padStart(4, '0')}`;
};

const createPayment = async (data) => {
  const { invoice_id, amount, paid_on, method, reference, received_by, payment_proof } = data;
  const receipt_no = await generateReceiptNo();
  const { rows } = await pool.query(
    `INSERT INTO fee_payments (invoice_id, amount, paid_on, method, reference, received_by, payment_proof, receipt_no)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
     RETURNING *`,
    [invoice_id, amount, paid_on || new Date(), method, reference, received_by, payment_proof, receipt_no]
  );
  return rows[0];
};

const updateInvoiceStatus = async (invoice_id) => {
  await pool.query(
    `UPDATE fee_invoices SET
       amount_paid = (SELECT COALESCE(SUM(amount), 0) FROM fee_payments WHERE invoice_id = $1),
       status = CASE
         WHEN (SELECT COALESCE(SUM(amount), 0) FROM fee_payments WHERE invoice_id = $1) <= 0 THEN 'unpaid'
         WHEN (SELECT COALESCE(SUM(amount), 0) FROM fee_payments WHERE invoice_id = $1) >= amount_due THEN 'paid'
         ELSE 'partial'
       END
     WHERE id = $1`,
    [invoice_id]
  );
};

const deletePayment = async (id) => {
  await pool.query('DELETE FROM fee_payments WHERE id = $1', [id]);
};

module.exports = {
  getAllPayments,
  getPaymentById,
  getPaymentsByInvoice,
  getPaymentsByStudent,
  createPayment,
  updateInvoiceStatus,
  deletePayment,
};