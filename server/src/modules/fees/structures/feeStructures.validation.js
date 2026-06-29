const { body, validationResult } = require('express-validator');

const validateStructure = [
  body('school_id')
    .notEmpty().withMessage('School is required'),

  body('class_id')
    .notEmpty().withMessage('Class is required'),

  body('fee_category_id')
    .notEmpty().withMessage('Fee category is required'),

  body('academic_year')
    .notEmpty().withMessage('Academic year is required'),

  body('term')
    .notEmpty().withMessage('Term is required')
    .isIn(['First', 'Second', 'Third'])
    .withMessage('Term must be First, Second or Third'),

  body('amount')
    .notEmpty().withMessage('Amount is required')
    .isFloat({ min: 0 }).withMessage('Amount must be a positive number'),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }
    next();
  },
];

module.exports = { validateStructure };