const { getAllAssignments, getAssignmentById, getAssignmentsByStudent, createAssignment, bulkCreateAssignments, deleteAssignment, updateAssignmentStatus } = require('./feeAssignments.model');
const { getStructureById } = require('../structures/feeStructures.model');
const { getStudentById } = require('../../students/students.model');

const fetchAllAssignments = async (school_id, status) => {
  return await getAllAssignments(school_id, status);
};

const fetchAssignmentById = async (id) => {
  const assignment = await getAssignmentById(id);
  if (!assignment) throw new Error('Fee assignment not found');
  return assignment;
};

const fetchAssignmentsByStudent = async (student_id) => {
  return await getAssignmentsByStudent(student_id);
};

const addAssignment = async (data) => {
  const structure = await getStructureById(data.fee_structure_id);
  if (!structure) throw new Error('Fee structure not found');

  const student = await getStudentById(data.student_id);
  if (!student) throw new Error('Student not found');

  return await createAssignment({
    ...data,
    amount_due: structure.amount,
    academic_year: data.academic_year || structure.academic_year,
    term: data.term || structure.term,
  });
};

const addBulkAssignments = async (records) => {
  if (!records || !records.length) throw new Error('No assignments provided');
  const results = [];
  for (const record of records) {
    const assignment = await addAssignment(record);
    results.push(assignment);
  }
  return results;
};

const removeAssignment = async (id) => {
  const assignment = await getAssignmentById(id);
  if (!assignment) throw new Error('Fee assignment not found');
  if (assignment.amount_paid > 0) throw new Error('Cannot delete an assignment that has payments');
  await deleteAssignment(id);
};

module.exports = {
  fetchAllAssignments,
  fetchAssignmentById,
  fetchAssignmentsByStudent,
  addAssignment,
  addBulkAssignments,
  removeAssignment,
  updateAssignmentStatus,
};