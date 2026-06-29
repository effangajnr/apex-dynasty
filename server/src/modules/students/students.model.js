const pool = require('../../config/db');

const getAllStudents = async (school_id) => {
  const { rows } = await pool.query(
    `SELECT s.*, 
            c.name AS class_name, c.arm AS class_arm,
            p.first_name AS parent_first_name, p.last_name AS parent_last_name,
            p.phone AS parent_phone
     FROM students s
     LEFT JOIN classes c ON c.id = s.current_class_id
     LEFT JOIN parents p ON p.id = s.parent_id
     WHERE s.school_id = $1
     ORDER BY s.last_name ASC`,
    [school_id]
  );
  return rows;
};

const getStudentById = async (id) => {
  const { rows } = await pool.query(
    `SELECT s.*, 
            c.name AS class_name, c.arm AS class_arm,
            p.first_name AS parent_first_name, p.last_name AS parent_last_name,
            p.phone AS parent_phone, p.email AS parent_email
     FROM students s
     LEFT JOIN classes c ON c.id = s.current_class_id
     LEFT JOIN parents p ON p.id = s.parent_id
     WHERE s.id = $1`,
    [id]
  );
  return rows[0];
};

const createStudent = async (data) => {
  const {
    school_id, admission_no, first_name, last_name, middle_name,
    gender, date_of_birth, current_class_id, parent_id,
    address, state_of_origin, religion, photo_url, date_admitted
  } = data;
  const { rows } = await pool.query(
    `INSERT INTO students 
      (school_id, admission_no, first_name, last_name, middle_name,
       gender, date_of_birth, current_class_id, parent_id,
       address, state_of_origin, religion, photo_url, date_admitted)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14)
     RETURNING *`,
    [
      school_id, admission_no, first_name, last_name, middle_name,
      gender, date_of_birth, current_class_id, parent_id,
      address, state_of_origin, religion, photo_url, date_admitted
    ]
  );
  return rows[0];
};

const updateStudent = async (id, data) => {
  const {
    first_name, last_name, middle_name, gender, date_of_birth,
    current_class_id, parent_id, address, state_of_origin,
    religion, photo_url, is_active
  } = data;
  const { rows } = await pool.query(
    `UPDATE students 
     SET first_name = $1, last_name = $2, middle_name = $3,
         gender = $4, date_of_birth = $5, current_class_id = $6,
         parent_id = $7, address = $8, state_of_origin = $9,
         religion = $10, photo_url = $11, is_active = $12
     WHERE id = $13
     RETURNING *`,
    [
      first_name, last_name, middle_name, gender, date_of_birth,
      current_class_id, parent_id, address, state_of_origin,
      religion, photo_url, is_active, id
    ]
  );
  return rows[0];
};

const promoteStudents = async (student_ids, new_class_id, academic_year) => {
  const results = [];
  for (const student_id of student_ids) {
    // Save current class to history
    const student = await pool.query(
      'SELECT * FROM students WHERE id = $1',
      [student_id]
    );
    const current = student.rows[0];

    await pool.query(
      `INSERT INTO student_classes (student_id, class_id, academic_year)
       VALUES ($1, $2, $3)`,
      [student_id, current.current_class_id, academic_year]
    );

    // Update to new class
    const { rows } = await pool.query(
      `UPDATE students SET current_class_id = $1
       WHERE id = $2
       RETURNING *`,
      [new_class_id, student_id]
    );
    results.push(rows[0]);
  }
  return results;
};

const graduateStudents = async (student_ids, academic_year) => {
  const results = [];
  for (const student_id of student_ids) {
    const student = await pool.query(
      'SELECT * FROM students WHERE id = $1',
      [student_id]
    );
    const current = student.rows[0];

    // Save to history
    await pool.query(
      `INSERT INTO student_classes (student_id, class_id, academic_year)
       VALUES ($1, $2, $3)`,
      [student_id, current.current_class_id, academic_year]
    );

    // Mark as inactive
    const { rows } = await pool.query(
      `UPDATE students SET is_active = FALSE
       WHERE id = $1
       RETURNING *`,
      [student_id]
    );
    results.push(rows[0]);
  }
  return results;
};

const deleteStudent = async (id) => {
  await pool.query('DELETE FROM students WHERE id = $1', [id]);
};

module.exports = {
  getAllStudents, getStudentById, createStudent,
  updateStudent, deleteStudent, promoteStudents, graduateStudents
};