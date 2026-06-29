const { body, validationResult } = require('express-validator');

const validateAssignSubject = [
  body('class_id')
    .notEmpty().withMessage('Class is required'),

  body('subject_id')
    .notEmpty().withMessage('Subject is required'),

  body('teacher_id')
    .optional(),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }
    next();
  },
];

const validateUpdateTeacher = [
  body('teacher_id')
    .notEmpty().withMessage('Teacher is required'),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }
    next();
  },
];

module.exports = { validateAssignSubject, validateUpdateTeacher };