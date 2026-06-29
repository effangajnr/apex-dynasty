const { fetchAttendanceByClassAndDate, fetchAttendanceByStudent, markSingleAttendance, markBulkAttendance } = require('./studentAttendance.service');

const getAttendanceByClassAndDate = async (req, res, next) => {
  try {
    const { class_id, date } = req.query;
    const attendance = await fetchAttendanceByClassAndDate(class_id, date);
    res.status(200).json({ success: true, data: attendance });
  } catch (err) {
    next(err);
  }
};

const getAttendanceByStudent = async (req, res, next) => {
  try {
    const { from, to } = req.query;
    const attendance = await fetchAttendanceByStudent(req.params.student_id, from, to);
    res.status(200).json({ success: true, data: attendance });
  } catch (err) {
    next(err);
  }
};

const markSingle = async (req, res, next) => {
  try {
    const attendance = await markSingleAttendance({
      ...req.body,
      recorded_by: req.user.id,
    });
    res.status(201).json({ success: true, data: attendance });
  } catch (err) {
    next(err);
  }
};

const markBulk = async (req, res, next) => {
  try {
    const { records } = req.body;
    const attendance = await markBulkAttendance(
      records.map((r) => ({ ...r, recorded_by: req.user.id }))
    );
    res.status(201).json({ success: true, data: attendance });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getAttendanceByClassAndDate,
  getAttendanceByStudent,
  markSingle,
  markBulk,
};