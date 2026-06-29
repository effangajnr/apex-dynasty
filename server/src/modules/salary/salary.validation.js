const { body, validationResult } = require('express-validator');

const validateVoucher = [
  body('school_id')
    .notEmpty().withMessage('School is required'),

  body('staff_id')
    .notEmpty().withMessage('Staff is required'),

  body('month')
    .notEmpty().withMessage('Month is required')
    .isIn(['January', 'February', 'March', 'April', 'May', 'June',
           'July', 'August', 'September', 'October', 'November', 'December'])
    .withMessage('Please enter a valid month'),

  body('year')
    .notEmpty().withMessage('Year is required')
    .isInt({ min: 2000 }).withMessage('Please enter a valid year'),

  body('basic_salary')
    .notEmpty().withMessage('Basic salary is required')
    .isFloat({ min: 0 }).withMessage('Basic salary must be a positive number'),

  body('allowances')
    .optional()
    .isFloat({ min: 0 }).withMessage('Allowances must be a positive number'),

  body('deductions')
    .optional()
    .isFloat({ min: 0 }).withMessage('Deductions must be a positive number'),

  body('payment_method')
    .optional()
    .isIn(['cash', 'transfer', 'cheque'])
    .withMessage('Payment method must be cash, transfer or cheque'),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }
    next();
  },
];

module.exports = { validateVoucher };