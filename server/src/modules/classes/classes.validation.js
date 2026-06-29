const { body, validationResult } = require('express-validator');

const validateClass = [
  body('school_id')
    .notEmpty().withMessage('School is required'),

  body('name')
    .notEmpty().withMessage('Class name is required'),

  body('arm')
    .notEmpty().withMessage('Arm is required'),

  body('level')
    .notEmpty().withMessage('Level is required')
    .isIn(['nursery', 'primary', 'junior', 'senior'])
    .withMessage('Level must be nursery, primary, junior or senior'),

  body('capacity')
    .optional()
    .isInt({ min: 1 }).withMessage('Capacity must be a positive number'),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }
    next();
  },
];

module.exports = { validateClass };