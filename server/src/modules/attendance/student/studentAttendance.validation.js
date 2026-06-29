const { body, validationResult } = require('express-validator');

const validateSingleAttendance = [
  body('school_id')
    .notEmpty().withMessage('School is required'),

  body('student_id')
    .notEmpty().withMessage('Student is required'),

  body('class_id')
    .notEmpty().withMessage('Class is required'),

  body('attendance_date')
    .notEmpty().withMessage('Date is required')
    .isDate().withMessage('Please enter a valid date'),

  body('status')
    .notEmpty().withMessage('Status is required')
    .isIn(['present', 'absent', 'late', 'excused'])
    .withMessage('Status must be present, absent, late or excused'),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }
    next();
  },
];

const validateBulkAttendance = [
  body('records')
    .isArray({ min: 1 }).withMessage('Records must be a non-empty array'),

  body('records.*.school_id')
    .notEmpty().withMessage('School is required for each record'),

  body('records.*.student_id')
    .notEmpty().withMessage('Student is required for each record'),

  body('records.*.class_id')
    .notEmpty().withMessage('Class is required for each record'),

  body('records.*.attendance_date')
    .notEmpty().withMessage('Date is required for each record')
    .isDate().withMessage('Please enter a valid date for each record'),

  body('records.*.status')
    .notEmpty().withMessage('Status is required for each record')
    .isIn(['present', 'absent', 'late', 'excused'])
    .withMessage('Status must be present, absent, late or excused'),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }
    next();
  },
];

module.exports = { validateSingleAttendance, validateBulkAttendance };