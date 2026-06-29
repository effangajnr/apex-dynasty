const { getAllStaff, getStaffById, createStaff, updateStaff, deleteStaff } = require('./staff.model');
const { getSchoolById } = require('../schools/schools.model');

const generateStaffNo = async (school_id, date_hired) => {
  const school = await getSchoolById(school_id);
  const year = new Date(date_hired || Date.now()).getFullYear().toString().slice(-2);
  const { rows } = await require('../../config/db').query(
    `SELECT COUNT(*) FROM staff WHERE school_id = $1 AND staff_no LIKE $2`,
    [school_id, `${year}/${school.staff_code}/%`]
  );
  const seq = parseInt(rows[0].count) + 1;
  return `${year}/${school.staff_code}/${String(seq).padStart(3, '0')}`;
};

const fetchAllStaff = async (school_id) => {
  return await getAllStaff(school_id);
};

const fetchStaffById = async (id) => {
  const staff = await getStaffById(id);
  if (!staff) throw new Error('Staff not found');
  return staff;
};

const addStaff = async (data) => {
  const staff_no = await generateStaffNo(data.school_id, data.date_hired);
  return await createStaff({ ...data, staff_no });
};

const editStaff = async (id, data) => {
  const staff = await getStaffById(id);
  if (!staff) throw new Error('Staff not found');
  return await updateStaff(id, data);
};

const removeStaff = async (id) => {
  const staff = await getStaffById(id);
  if (!staff) throw new Error('Staff not found');
  await deleteStaff(id);
};

module.exports = { fetchAllStaff, fetchStaffById, addStaff, editStaff, removeStaff };