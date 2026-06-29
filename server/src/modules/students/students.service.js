const { getAllStudents, getStudentById, createStudent, updateStudent, promoteStudents, graduateStudents, deleteStudent } = require('./students.model');
const { getSchoolById } = require('../schools/schools.model');

const generateAdmissionNo = async (school_id, date_admitted) => {
  const school = await getSchoolById(school_id);
  const year = new Date(date_admitted || Date.now()).getFullYear().toString().slice(-2);
  const { rows } = await require('../../config/db').query(
    `SELECT COUNT(*) FROM students WHERE school_id = $1 AND admission_no LIKE $2`,
    [school_id, `${year}/${school.abbreviation}/%`]
  );
  const seq = parseInt(rows[0].count) + 1;
  return `${year}/${school.abbreviation}/${String(seq).padStart(3, '0')}`;
};

const fetchAllStudents = async (school_id) => {
  return await getAllStudents(school_id);
};

const fetchStudentById = async (id) => {
  const student = await getStudentById(id);
  if (!student) throw new Error('Student not found');
  return student;
};

const addStudent = async (data) => {
  const admission_no = await generateAdmissionNo(data.school_id, data.date_admitted);
  return await createStudent({ ...data, admission_no });
};

const editStudent = async (id, data) => {
  const student = await getStudentById(id);
  if (!student) throw new Error('Student not found');
  return await updateStudent(id, data);
};

const promoteStudentsToClass = async (student_ids, new_class_id, academic_year) => {
  if (!student_ids || !student_ids.length) throw new Error('No students selected');
  if (!new_class_id) throw new Error('New class is required');
  if (!academic_year) throw new Error('Academic year is required');
  return await promoteStudents(student_ids, new_class_id, academic_year);
};

const graduateStudentsFromSchool = async (student_ids, academic_year) => {
  if (!student_ids || !student_ids.length) throw new Error('No students selected');
  if (!academic_year) throw new Error('Academic year is required');
  return await graduateStudents(student_ids, academic_year);
};

const removeStudent = async (id) => {
  const student = await getStudentById(id);
  if (!student) throw new Error('Student not found');
  await deleteStudent(id);
};

module.exports = { fetchAllStudents, fetchStudentById, addStudent, editStudent, removeStudent, promoteStudentsToClass, graduateStudentsFromSchool };

