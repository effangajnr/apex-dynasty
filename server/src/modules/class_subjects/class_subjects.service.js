const { getSubjectsByClass, assignSubjectToClass, removeSubjectFromClass, updateTeacherForSubject } = require('./class_subjects.model');
const { getClassById } = require('../classes/classes.model');
const { getSubjectById } = require('../subjects/subjects.model');
const { getStaffById } = require('../staff/staff.model');

const fetchSubjectsByClass = async (class_id) => {
  const cls = await getClassById(class_id);
  if (!cls) throw new Error('Class not found');
  return await getSubjectsByClass(class_id);
};

const assignSubject = async (data) => {
  const { class_id, subject_id, teacher_id } = data;

  const cls = await getClassById(class_id);
  if (!cls) throw new Error('Class not found');

  const subject = await getSubjectById(subject_id);
  if (!subject) throw new Error('Subject not found');

  if (teacher_id) {
    const teacher = await getStaffById(teacher_id);
    if (!teacher) throw new Error('Teacher not found');
  }

  return await assignSubjectToClass(data);
};

const removeSubject = async (class_id, subject_id) => {
  const cls = await getClassById(class_id);
  if (!cls) throw new Error('Class not found');

  const subject = await getSubjectById(subject_id);
  if (!subject) throw new Error('Subject not found');

  await removeSubjectFromClass(class_id, subject_id);
};

const updateTeacher = async (class_id, subject_id, teacher_id) => {
  const teacher = await getStaffById(teacher_id);
  if (!teacher) throw new Error('Teacher not found');

  const updated = await updateTeacherForSubject(class_id, subject_id, teacher_id);
  if (!updated) throw new Error('Class subject assignment not found');
  return updated;
};

module.exports = { fetchSubjectsByClass, assignSubject, removeSubject, updateTeacher };