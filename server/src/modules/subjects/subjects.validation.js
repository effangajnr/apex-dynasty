const { body, validationResult } = require('express-validator');

const validateSubject = [
  body('school_id')
    .notEmpty().withMessage('School is required'),

  body('code')
    .notEmpty().withMessage('Subject code is required'),

  body('name')
    .notEmpty().withMessage('Subject name is required'),

  body('category')
    .notEmpty().withMessage('Category is required')
    .isIn(['core', 'elective', 'vocational'])
    .withMessage('Category must be core, elective or vocational'),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }
    next();
  },
];

module.exports = { validateSubject };