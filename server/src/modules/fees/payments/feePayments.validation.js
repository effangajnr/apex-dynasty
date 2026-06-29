const { body, validationResult } = require('express-validator');

const validatePayment = [
  body('invoice_id')
    .notEmpty().withMessage('Invoice is required'),

  body('amount')
    .notEmpty().withMessage('Amount is required')
    .isFloat({ min: 1 }).withMessage('Amount must be greater than 0'),

  body('method')
    .notEmpty().withMessage('Payment method is required')
    .isIn(['cash', 'transfer', 'card', 'pos', 'online'])
    .withMessage('Method must be cash, transfer, card, pos or online'),

  body('paid_on')
    .optional()
    .isDate().withMessage('Please enter a valid date'),

  body('reference')
    .optional(),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }
    next();
  },
];

module.exports = { validatePayment };