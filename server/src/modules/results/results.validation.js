const { body, validationResult } = require('express-validator');

const validateResult = [
  body('school_id')
    .notEmpty().withMessage('School is required'),

  body('student_id')
    .notEmpty().withMessage('Student is required'),

  body('class_id')
    .notEmpty().withMessage('Class is required'),

  body('subject_id')
    .notEmpty().withMessage('Subject is required'),

  body('academic_year')
    .notEmpty().withMessage('Academic year is required'),

  body('term')
    .notEmpty().withMessage('Term is required')
    .isIn(['First', 'Second', 'Third'])
    .withMessage('Term must be First, Second or Third'),

  body('ca_score')
    .notEmpty().withMessage('CA score is required')
    .isFloat({ min: 0, max: 100 }).withMessage('CA score must be between 0 and 100'),

  body('exam_score')
    .notEmpty().withMessage('Exam score is required')
    .isFloat({ min: 0, max: 100 }).withMessage('Exam score must be between 0 and 100'),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }
    next();
  },
];

const validateBulkResults = [
  body('records')
    .isArray({ min: 1 }).withMessage('Records must be a non-empty array'),

  body('records.*.school_id')
    .notEmpty().withMessage('School is required for each record'),

  body('records.*.student_id')
    .notEmpty().withMessage('Student is required for each record'),

  body('records.*.class_id')
    .notEmpty().withMessage('Class is required for each record'),

  body('records.*.subject_id')
    .notEmpty().withMessage('Subject is required for each record'),

  body('records.*.academic_year')
    .notEmpty().withMessage('Academic year is required for each record'),

  body('records.*.term')
    .notEmpty().withMessage('Term is required for each record')
    .isIn(['First', 'Second', 'Third'])
    .withMessage('Term must be First, Second or Third'),

  body('records.*.ca_score')
    .notEmpty().withMessage('CA score is required for each record')
    .isFloat({ min: 0, max: 100 }).withMessage('CA score must be between 0 and 100'),

  body('records.*.exam_score')
    .notEmpty().withMessage('Exam score is required for each record')
    .isFloat({ min: 0, max: 100 }).withMessage('Exam score must be between 0 and 100'),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }
    next();
  },
];

module.exports = { validateResult, validateBulkResults };