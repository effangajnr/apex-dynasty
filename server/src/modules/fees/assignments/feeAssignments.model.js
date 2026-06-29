const pool = require('../../../config/db');

const getAllAssignments = async (school_id, status) => {
  let query = `
    SELECT fi.*,
           s.first_name, s.last_name, s.admission_no,
           c.name AS class_name, c.arm AS class_arm,
           fs.amount AS structure_amount, fs.term AS structure_term,
           fc.name AS category_name
     FROM fee_invoices fi
     JOIN students s ON s.id = fi.student_id
     JOIN classes c ON c.id = s.current_class_id
     JOIN fee_structures fs ON fs.id = fi.fee_structure_id
     LEFT JOIN fee_categories fc ON fc.id = fs.fee_category_id
     WHERE fi.school_id = $1
  `;
  const params = [school_id];
  if (status) {
    query += ` AND fi.status = $2`;
    params.push(status);
  }
  query += ` ORDER BY fi.created_at DESC`;
  const { rows } = await pool.query(query, params);
  return rows;
};

const getAssignmentById = async (id) => {
  const { rows } = await pool.query(
    `SELECT fi.*,
            s.first_name, s.last_name, s.admission_no,
            c.name AS class_name, c.arm AS class_arm,
            fs.amount AS structure_amount,
            fc.name AS category_name
     FROM fee_invoices fi
     JOIN students s ON s.id = fi.student_id
     JOIN classes c ON c.id = s.current_class_id
     JOIN fee_structures fs ON fs.id = fi.fee_structure_id
     LEFT JOIN fee_categories fc ON fc.id = fs.fee_category_id
     WHERE fi.id = $1`,
    [id]
  );
  return rows[0];
};

const getAssignmentsByStudent = async (student_id) => {
  const { rows } = await pool.query(
    `SELECT fi.*,
            fs.amount AS structure_amount, fs.term AS structure_term,
            fc.name AS category_name
     FROM fee_invoices fi
     JOIN fee_structures fs ON fs.id = fi.fee_structure_id
     LEFT JOIN fee_categories fc ON fc.id = fs.fee_category_id
     WHERE fi.student_id = $1
     ORDER BY fi.created_at DESC`,
    [student_id]
  );
  return rows;
};

const createAssignment = async (data) => {
  const { school_id, student_id, fee_structure_id, academic_year, term, amount_due, due_date } = data;
  const { rows } = await pool.query(
    `INSERT INTO fee_invoices (school_id, student_id, fee_structure_id, academic_year, term, amount_due, due_date)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING *`,
    [school_id, student_id, fee_structure_id, academic_year, term, amount_due, due_date]
  );
  return rows[0];
};

const bulkCreateAssignments = async (records) => {
  const results = [];
  for (const record of records) {
    const row = await createAssignment(record);
    results.push(row);
  }
  return results;
};

const deleteAssignment = async (id) => {
  await pool.query('DELETE FROM fee_invoices WHERE id = $1', [id]);
};

const updateAssignmentStatus = async (invoice_id) => {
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

module.exports = {
  getAllAssignments,
  getAssignmentById,
  getAssignmentsByStudent,
  createAssignment,
  bulkCreateAssignments,
  deleteAssignment,
  updateAssignmentStatus,
};