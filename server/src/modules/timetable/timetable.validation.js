const { body, validationResult } = require('express-validator');

const validateTimetableEntry = [
  body('school_id')
    .notEmpty().withMessage('School is required'),

  body('class_id')
    .notEmpty().withMessage('Class is required'),

  body('subject_id')
    .notEmpty().withMessage('Subject is required'),

  body('day_of_week')
    .notEmpty().withMessage('Day of week is required')
    .isIn(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'])
    .withMessage('Day must be Monday, Tuesday, Wednesday, Thursday or Friday'),

  body('start_time')
    .notEmpty().withMessage('Start time is required'),

  body('end_time')
    .notEmpty().withMessage('End time is required'),

  body('teacher_id')
    .optional(),

  body('room')
    .optional(),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }
    next();
  },
];

module.exports = { validateTimetableEntry };