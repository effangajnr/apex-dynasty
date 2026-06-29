const { body, validationResult } = require('express-validator');

const validateCategory = [
  body('school_id')
    .notEmpty().withMessage('School is required'),

  body('name')
    .notEmpty().withMessage('Category name is required'),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }
    next();
  },
];

module.exports = { validateCategory };