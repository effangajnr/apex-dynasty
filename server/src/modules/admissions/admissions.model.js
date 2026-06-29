const pool = require('../../config/db');

const getAllAdmissions = async (school_id, status) => {
  let query = `
    SELECT a.*,
           u.full_name AS reviewed_by_name
     FROM admissions a
     LEFT JOIN users u ON u.id = a.reviewed_by
     WHERE a.school_id = $1
  `;
  const params = [school_id];
  if (status) {
    query += ` AND a.status = $2`;
    params.push(status);
  }
  query += ` ORDER BY a.created_at DESC`;
  const { rows } = await pool.query(query, params);
  return rows;
};

const getAdmissionById = async (id) => {
  const { rows } = await pool.query(
    `SELECT a.*,
            u.full_name AS reviewed_by_name
     FROM admissions a
     LEFT JOIN users u ON u.id = a.reviewed_by
     WHERE a.id = $1`,
    [id]
  );
  return rows[0];
};

const createAdmission = async (data) => {
  const {
    school_id, applicant_first_name, applicant_last_name,
    applicant_dob, applicant_gender, desired_class,
    parent_name, parent_phone, parent_email, notes
  } = data;
  const { rows } = await pool.query(
    `INSERT INTO admissions
      (school_id, applicant_first_name, applicant_last_name,
       applicant_dob, applicant_gender, desired_class,
       parent_name, parent_phone, parent_email, notes)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
     RETURNING *`,
    [
      school_id, applicant_first_name, applicant_last_name,
      applicant_dob, applicant_gender, desired_class,
      parent_name, parent_phone, parent_email, notes
    ]
  );
  return rows[0];
};

const updateAdmissionStatus = async (id, status, reviewed_by) => {
  const { rows } = await pool.query(
    `UPDATE admissions
     SET status = $1, reviewed_by = $2
     WHERE id = $3
     RETURNING *`,
    [status, reviewed_by, id]
  );
  return rows[0];
};

const deleteAdmission = async (id) => {
  await pool.query('DELETE FROM admissions WHERE id = $1', [id]);
};

module.exports = { getAllAdmissions, getAdmissionById, createAdmission, updateAdmissionStatus, deleteAdmission };