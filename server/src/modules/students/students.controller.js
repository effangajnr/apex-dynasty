const { fetchAllStudents, fetchStudentById, addStudent, editStudent, removeStudent, promoteStudentsToClass, graduateStudentsFromSchool } = require('./students.service');

const getAllStudents = async (req, res, next) => {
  try {
    const { school_id } = req.query;
    const students = await fetchAllStudents(school_id);
    res.status(200).json({ success: true, data: students });
  } catch (err) {
    next(err);
  }
};

const getStudentById = async (req, res, next) => {
  try {
    const student = await fetchStudentById(req.params.id);
    res.status(200).json({ success: true, data: student });
  } catch (err) {
    next(err);
  }
};

const createStudent = async (req, res, next) => {
  try {
    const photo_url = req.file ? `/uploads/students/${req.file.filename}` : null;
    const student = await addStudent({ ...req.body, photo_url });
    res.status(201).json({ success: true, data: student });
  } catch (err) {
    next(err);
  }
};

const updateStudent = async (req, res, next) => {
  try {
    const photo_url = req.file ? `/uploads/students/${req.file.filename}` : req.body.photo_url;
    const student = await editStudent(req.params.id, { ...req.body, photo_url });
    res.status(200).json({ success: true, data: student });
  } catch (err) {
    next(err);
  }
};

const promote = async (req, res, next) => {
  try {
    const { student_ids, new_class_id, academic_year } = req.body;
    const students = await promoteStudentsToClass(student_ids, new_class_id, academic_year);
    res.status(200).json({ success: true, data: students });
  } catch (err) {
    next(err);
  }
};

const graduate = async (req, res, next) => {
  try {
    const { student_ids, academic_year } = req.body;
    const students = await graduateStudentsFromSchool(student_ids, academic_year);
    res.status(200).json({ success: true, data: students });
  } catch (err) {
    next(err);
  }
};


const deleteStudent = async (req, res, next) => {
  try {
    await removeStudent(req.params.id);
    res.status(200).json({ success: true, message: 'Student deleted successfully' });
  } catch (err) {
    next(err);
  }
};

module.exports = { getAllStudents, getStudentById, createStudent, updateStudent, deleteStudent, promote, graduate };

