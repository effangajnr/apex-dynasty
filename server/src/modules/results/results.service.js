const { getResultsByStudent, getResultsByClass, createResult, bulkCreateResults, deleteResult } = require('./results.model');

const fetchResultsByStudent = async (student_id, academic_year, term) => {
  if (!student_id || !academic_year || !term) throw new Error('Student, academic year and term are required');
  return await getResultsByStudent(student_id, academic_year, term);
};

const fetchResultsByClass = async (class_id, academic_year, term) => {
  if (!class_id || !academic_year || !term) throw new Error('Class, academic year and term are required');
  return await getResultsByClass(class_id, academic_year, term);
};

const addResult = async (data) => {
  return await createResult(data);
};

const addBulkResults = async (records) => {
  if (!records || !records.length) throw new Error('No results provided');
  return await bulkCreateResults(records);
};

const removeResult = async (id) => {
  await deleteResult(id);
};

module.exports = { fetchResultsByStudent, fetchResultsByClass, addResult, addBulkResults, removeResult };