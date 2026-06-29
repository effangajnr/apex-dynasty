const { fetchSubjectsByClass, assignSubject, removeSubject, updateTeacher } = require('./class_subjects.service');

const getSubjectsByClass = async (req, res, next) => {
  try {
    const { class_id } = req.query;
    const subjects = await fetchSubjectsByClass(class_id);
    res.status(200).json({ success: true, data: subjects });
  } catch (err) {
    next(err);
  }
};

const assignSubjectToClass = async (req, res, next) => {
  try {
    const data = await assignSubject(req.body);
    res.status(201).json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

const removeSubjectFromClass = async (req, res, next) => {
  try {
    const { class_id, subject_id } = req.params;
    await removeSubject(class_id, subject_id);
    res.status(200).json({ success: true, message: 'Subject removed from class successfully' });
  } catch (err) {
    next(err);
  }
};

const updateTeacherForSubject = async (req, res, next) => {
  try {
    const { class_id, subject_id } = req.params;
    const { teacher_id } = req.body;
    const data = await updateTeacher(class_id, subject_id, teacher_id);
    res.status(200).json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

module.exports = { getSubjectsByClass, assignSubjectToClass, removeSubjectFromClass, updateTeacherForSubject };