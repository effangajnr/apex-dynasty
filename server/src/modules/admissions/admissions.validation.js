const { body, validationResult } = require('express-validator');

const validateAdmission = [
  body('school_id')
    .notEmpty().withMessage('School is required'),

  body('applicant_first_name')
    .notEmpty().withMessage('Applicant first name is required'),

  body('applicant_last_name')
    .notEmpty().withMessage('Applicant last name is required'),

  body('applicant_dob')
    .optional()
    .isDate().withMessage('Please enter a valid date of birth'),

  body('applicant_gender')
    .optional()
    .isIn(['male', 'female'])
    .withMessage('Gender must be male or female'),

  body('desired_class')
    .notEmpty().withMessage('Desired class is required'),

  body('parent_name')
    .notEmpty().withMessage('Parent name is required'),

  body('parent_phone')
    .notEmpty().withMessage('Parent phone is required'),

  body('parent_email')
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

const validateReview = [
  body('status')
    .notEmpty().withMessage('Status is required')
    .isIn(['approved', 'rejected'])
    .withMessage('Status must be approved or rejected'),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }
    next();
  },
];

module.exports = { validateAdmission, validateReview };