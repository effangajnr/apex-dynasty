const express = require('express');
const router = express.Router();
const { loginUser, getMe } = require('./auth.controller');
const { validateLogin } = require('./auth.validation');
const authMiddleware = require('../../middleware/authMiddleware');

router.post('/login', validateLogin, loginUser);
router.get('/me', authMiddleware, getMe);

module.exports = router;