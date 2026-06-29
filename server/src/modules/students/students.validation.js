const { body, validationResult } = require('express-validator');

const validateStudent = [
  body('school_id')
    .notEmpty().withMessage('School is required'),

  body('first_name')
    .notEmpty().withMessage('First name is required'),

  body('last_name')
    .notEmpty().withMessage('Last name is required'),

  body('gender')
    .notEmpty().withMessage('Gender is required')
    .isIn(['male', 'female'])
    .withMessage('Gender must be male or female'),

  body('date_of_birth')
    .notEmpty().withMessage('Date of birth is required')
    .isDate().withMessage('Please enter a valid date'),

  body('current_class_id')
    .notEmpty().withMessage('Class is required'),

  body('parent_id')
    .notEmpty().withMessage('Parent is required'),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }
    next();
  },
];

module.exports = { validateStudent };