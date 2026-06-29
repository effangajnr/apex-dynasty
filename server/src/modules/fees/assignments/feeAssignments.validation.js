const { body, validationResult } = require('express-validator');

const validateAssignment = [
  body('school_id')
    .notEmpty().withMessage('School is required'),

  body('student_id')
    .notEmpty().withMessage('Student is required'),

  body('fee_structure_id')
    .notEmpty().withMessage('Fee structure is required'),

  body('due_date')
    .optional()
    .isDate().withMessage('Please enter a valid due date'),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }
    next();
  },
];

const validateBulkAssignment = [
  body('records')
    .isArray({ min: 1 }).withMessage('Records must be a non-empty array'),

  body('records.*.school_id')
    .notEmpty().withMessage('School is required for each record'),

  body('records.*.student_id')
    .notEmpty().withMessage('Student is required for each record'),

  body('records.*.fee_structure_id')
    .notEmpty().withMessage('Fee structure is required for each record'),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }
    next();
  },
];

module.exports = { validateAssignment, validateBulkAssignment };