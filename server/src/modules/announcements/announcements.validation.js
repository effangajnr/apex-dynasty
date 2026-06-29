const { body, validationResult } = require('express-validator');

const validateAnnouncement = [
  body('school_id')
    .notEmpty().withMessage('School is required'),

  body('title')
    .notEmpty().withMessage('Title is required'),

  body('body')
    .notEmpty().withMessage('Body is required'),

  body('audience')
    .notEmpty().withMessage('Audience is required')
    .isIn(['all', 'parents', 'staff', 'students'])
    .withMessage('Audience must be all, parents, staff or students'),

  body('is_public')
    .optional()
    .isBoolean().withMessage('is_public must be true or false'),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }
    next();
  },
];

module.exports = { validateAnnouncement };