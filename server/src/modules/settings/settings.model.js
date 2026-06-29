const pool = require('../../config/db');

const getSettingsBySchool = async (school_id) => {
  const { rows } = await pool.query(
    'SELECT * FROM settings WHERE school_id = $1',
    [school_id]
  );
  return rows[0];
};

const createOrUpdateSettings = async (data) => {
  const { school_id, academic_year, current_term, motto, primary_color, secondary_color } = data;
  const { rows } = await pool.query(
    `INSERT INTO settings (school_id, academic_year, current_term, motto, primary_color, secondary_color)
     VALUES ($1, $2, $3, $4, $5, $6)
     ON CONFLICT (school_id)
     DO UPDATE SET
       academic_year   = $2,
       current_term    = $3,
       motto           = $4,
       primary_color   = $5,
       secondary_color = $6,
       updated_at      = NOW()
     RETURNING *`,
    [school_id, academic_year, current_term, motto, primary_color, secondary_color]
  );
  return rows[0];
};

module.exports = { getSettingsBySchool, createOrUpdateSettings };