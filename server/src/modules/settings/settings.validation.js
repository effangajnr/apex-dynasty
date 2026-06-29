const { body, validationResult } = require('express-validator');

const validateSettings = [
  body('school_id')
    .notEmpty().withMessage('School is required'),

  body('academic_year')
    .notEmpty().withMessage('Academic year is required'),

  body('current_term')
    .notEmpty().withMessage('Current term is required')
    .isIn(['First', 'Second', 'Third'])
    .withMessage('Term must be First, Second or Third'),

  body('primary_color')
    .optional(),

  body('secondary_color')
    .optional(),

  body('motto')
    .optional(),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }
    next();
  },
];

module.exports = { validateSettings };