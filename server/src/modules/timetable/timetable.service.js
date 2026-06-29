const { getTimetableByClass, getTimetableByTeacher, getTimetableEntryById, createTimetableEntry, updateTimetableEntry, deleteTimetableEntry, clearTimetableByClass } = require('./timetable.model');

const fetchTimetableByClass = async (class_id) => {
  if (!class_id) throw new Error('Class is required');
  return await getTimetableByClass(class_id);
};

const fetchTimetableByTeacher = async (teacher_id) => {
  if (!teacher_id) throw new Error('Teacher is required');
  return await getTimetableByTeacher(teacher_id);
};

const addTimetableEntry = async (data) => {
  if (!data.school_id) throw new Error('School is required');
  if (!data.class_id) throw new Error('Class is required');
  if (!data.subject_id) throw new Error('Subject is required');
  if (!data.day_of_week) throw new Error('Day of week is required');
  if (!data.start_time) throw new Error('Start time is required');
  if (!data.end_time) throw new Error('End time is required');
  return await createTimetableEntry(data);
};

const editTimetableEntry = async (id, data) => {
  const entry = await getTimetableEntryById(id);
  if (!entry) throw new Error('Timetable entry not found');
  return await updateTimetableEntry(id, data);
};

const removeTimetableEntry = async (id) => {
  const entry = await getTimetableEntryById(id);
  if (!entry) throw new Error('Timetable entry not found');
  await deleteTimetableEntry(id);
};

const clearClassTimetable = async (class_id) => {
  if (!class_id) throw new Error('Class is required');
  await clearTimetableByClass(class_id);
};

module.exports = {
  fetchTimetableByClass,
  fetchTimetableByTeacher,
  addTimetableEntry,
  editTimetableEntry,
  removeTimetableEntry,
  clearClassTimetable,
};