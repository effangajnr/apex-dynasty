const { fetchAttendanceByDate, fetchAttendanceByStaff, markSingleAttendance, markBulkAttendance } = require('./staffAttendance.service');

const getAttendanceByDate = async (req, res, next) => {
  try {
    const { school_id, date } = req.query;
    const attendance = await fetchAttendanceByDate(school_id, date);
    res.status(200).json({ success: true, data: attendance });
  } catch (err) {
    next(err);
  }
};

const getAttendanceByStaff = async (req, res, next) => {
  try {
    const { from, to } = req.query;
    const attendance = await fetchAttendanceByStaff(req.params.staff_id, from, to);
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
  getAttendanceByDate,
  getAttendanceByStaff,
  markSingle,
  markBulk,
};