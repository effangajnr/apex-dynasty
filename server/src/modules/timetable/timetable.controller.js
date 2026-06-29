const { fetchTimetableByClass, fetchTimetableByTeacher, addTimetableEntry, editTimetableEntry, removeTimetableEntry, clearClassTimetable } = require('./timetable.service');

const getTimetableByClass = async (req, res, next) => {
  try {
    const { class_id } = req.query;
    const timetable = await fetchTimetableByClass(class_id);
    res.status(200).json({ success: true, data: timetable });
  } catch (err) {
    next(err);
  }
};

const getTimetableByTeacher = async (req, res, next) => {
  try {
    const timetable = await fetchTimetableByTeacher(req.params.teacher_id);
    res.status(200).json({ success: true, data: timetable });
  } catch (err) {
    next(err);
  }
};

const createTimetableEntry = async (req, res, next) => {
  try {
    const entry = await addTimetableEntry(req.body);
    res.status(201).json({ success: true, data: entry });
  } catch (err) {
    next(err);
  }
};

const updateTimetableEntry = async (req, res, next) => {
  try {
    const entry = await editTimetableEntry(req.params.id, req.body);
    res.status(200).json({ success: true, data: entry });
  } catch (err) {
    next(err);
  }
};

const deleteTimetableEntry = async (req, res, next) => {
  try {
    await removeTimetableEntry(req.params.id);
    res.status(200).json({ success: true, message: 'Timetable entry deleted successfully' });
  } catch (err) {
    next(err);
  }
};

const clearTimetable = async (req, res, next) => {
  try {
    const { class_id } = req.query;
    await clearClassTimetable(class_id);
    res.status(200).json({ success: true, message: 'Timetable cleared successfully' });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getTimetableByClass,
  getTimetableByTeacher,
  createTimetableEntry,
  updateTimetableEntry,
  deleteTimetableEntry,
  clearTimetable,
};