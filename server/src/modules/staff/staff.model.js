const pool = require('../../config/db');

const getAllStaff = async (school_id) => {
  const { rows } = await pool.query(
    'SELECT * FROM staff WHERE school_id = $1 ORDER BY last_name ASC',
    [school_id]
  );
  return rows;
};

const getStaffById = async (id) => {
  const { rows } = await pool.query(
    'SELECT * FROM staff WHERE id = $1',
    [id]
  );
  return rows[0];
};

const createStaff = async (data) => {
  const {
    school_id, staff_no, first_name, last_name, gender,
    date_of_birth, phone, email, role, department,
    qualification, date_hired, photo_url
  } = data;
  const { rows } = await pool.query(
    `INSERT INTO staff
      (school_id, staff_no, first_name, last_name, gender,
       date_of_birth, phone, email, role, department,
       qualification, date_hired, photo_url)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)
     RETURNING *`,
    [
      school_id, staff_no, first_name, last_name, gender,
      date_of_birth, phone, email, role, department,
      qualification, date_hired, photo_url
    ]
  );
  return rows[0];
};

const updateStaff = async (id, data) => {
  const {
    first_name, last_name, gender, date_of_birth, phone,
    email, role, department, qualification, date_hired,
    photo_url, is_active
  } = data;
  const { rows } = await pool.query(
    `UPDATE staff
     SET first_name = $1, last_name = $2, gender = $3,
         date_of_birth = $4, phone = $5, email = $6,
         role = $7, department = $8, qualification = $9,
         date_hired = $10, photo_url = $11, is_active = $12
     WHERE id = $13
     RETURNING *`,
    [
      first_name, last_name, gender, date_of_birth, phone,
      email, role, department, qualification, date_hired,
      photo_url, is_active, id
    ]
  );
  return rows[0];
};

const deleteStaff = async (id) => {
  await pool.query('DELETE FROM staff WHERE id = $1', [id]);
};

module.exports = { getAllStaff, getStaffById, createStaff, updateStaff, deleteStaff };