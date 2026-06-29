const { getAllSubjects, getSubjectById, createSubject, updateSubject, deleteSubject } = require('./subjects.model');

const fetchAllSubjects = async (school_id) => {
  return await getAllSubjects(school_id);
};

const fetchSubjectById = async (id) => {
  const subject = await getSubjectById(id);
  if (!subject) throw new Error('Subject not found');
  return subject;
};

const addSubject = async (data) => {
  return await createSubject(data);
};

const editSubject = async (id, data) => {
  const subject = await getSubjectById(id);
  if (!subject) throw new Error('Subject not found');
  return await updateSubject(id, data);
};

const removeSubject = async (id) => {
  const subject = await getSubjectById(id);
  if (!subject) throw new Error('Subject not found');
  await deleteSubject(id);
};

module.exports = { fetchAllSubjects, fetchSubjectById, addSubject, editSubject, removeSubject };