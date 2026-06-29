const { body, validationResult } = require('express-validator');

const validateParent = [
  body('school_id')
    .notEmpty().withMessage('School is required'),

  body('first_name')
    .notEmpty().withMessage('First name is required'),

  body('last_name')
    .notEmpty().withMessage('Last name is required'),

  body('relationship')
    .notEmpty().withMessage('Relationship is required')
    .isIn(['father', 'mother', 'guardian'])
    .withMessage('Relationship must be father, mother or guardian'),

  body('phone')
    .notEmpty().withMessage('Phone number is required'),

  body('email')
    .optional()
    .isEmail().withMessage('Please enter a valid email'),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }
    next();
  },
];

module.exports = { validateParent };