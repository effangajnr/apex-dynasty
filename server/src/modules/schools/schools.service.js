const { getAllSchools, getSchoolById, updateSchool } = require('./schools.model');

const fetchAllSchools = async () => {
  return await getAllSchools();
};

const fetchSchoolById = async (id) => {
  const school = await getSchoolById(id);
  if (!school) throw new Error('School not found');
  return school;
};

const editSchool = async (id, data) => {
  const school = await getSchoolById(id);
  if (!school) throw new Error('School not found');
  return await updateSchool(id, data);
};

module.exports = { fetchAllSchools, fetchSchoolById, editSchool };