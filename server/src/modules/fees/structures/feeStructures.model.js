const pool = require('../../../config/db');

const getAllStructures = async (school_id) => {
  const { rows } = await pool.query(
    `SELECT fs.*, 
            c.name AS class_name, c.arm AS class_arm,
            fc.name AS category_name
     FROM fee_structures fs
     JOIN classes c ON c.id = fs.class_id
     LEFT JOIN fee_categories fc ON fc.id = fs.fee_category_id
     WHERE fs.school_id = $1
     ORDER BY fs.academic_year DESC, fs.term ASC, c.name ASC`,
    [school_id]
  );
  return rows;
};

const getStructureById = async (id) => {
  const { rows } = await pool.query(
    `SELECT fs.*, 
            c.name AS class_name, c.arm AS class_arm,
            fc.name AS category_name
     FROM fee_structures fs
     JOIN classes c ON c.id = fs.class_id
     LEFT JOIN fee_categories fc ON fc.id = fs.fee_category_id
     WHERE fs.id = $1`,
    [id]
  );
  return rows[0];
};

const createStructure = async (data) => {
  const { school_id, class_id, fee_category_id, academic_year, term, amount, description } = data;
  const { rows } = await pool.query(
    `INSERT INTO fee_structures (school_id, class_id, fee_category_id, academic_year, term, amount, description)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING *`,
    [school_id, class_id, fee_category_id, academic_year, term, amount, description]
  );
  return rows[0];
};

const updateStructure = async (id, data) => {
  const { class_id, fee_category_id, academic_year, term, amount, description } = data;
  const { rows } = await pool.query(
    `UPDATE fee_structures
     SET class_id = $1, fee_category_id = $2, academic_year = $3, 
         term = $4, amount = $5, description = $6
     WHERE id = $7
     RETURNING *`,
    [class_id, fee_category_id, academic_year, term, amount, description, id]
  );
  return rows[0];
};

const deleteStructure = async (id) => {
  await pool.query('DELETE FROM fee_structures WHERE id = $1', [id]);
};

module.exports = { getAllStructures, getStructureById, createStructure, updateStructure, deleteStructure };