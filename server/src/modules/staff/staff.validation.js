const { body, validationResult } = require('express-validator');

const validateStaff = [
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

  body('phone')
    .notEmpty().withMessage('Phone number is required'),

  body('email')
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please enter a valid email'),

  body('role')
    .notEmpty().withMessage('Role is required')
    .isIn(['teacher', 'bursar', 'admin', 'support'])
    .withMessage('Role must be teacher, bursar, admin or support'),

  body('date_hired')
    .notEmpty().withMessage('Date hired is required')
    .isDate().withMessage('Please enter a valid date'),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }
    next();
  },
];

module.exports = { validateStaff };