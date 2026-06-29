const { login } = require('./auth.service');

const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const data = await login(email, password);
    res.status(200).json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

const getMe = async (req, res, next) => {
  try {
    res.status(200).json({ success: true, data: req.user });
  } catch (err) {
    next(err);
  }
};

module.exports = { loginUser, getMe };