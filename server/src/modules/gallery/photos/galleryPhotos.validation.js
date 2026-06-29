const { body, validationResult } = require('express-validator');

const validatePhoto = [
  body('album_id')
    .notEmpty().withMessage('Album is required'),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }
    next();
  },
];

module.exports = { validatePhoto };