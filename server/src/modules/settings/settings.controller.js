const { fetchSettingsBySchool, saveSettings } = require('./settings.service');

const getSettingsBySchool = async (req, res, next) => {
  try {
    const { school_id } = req.query;
    const settings = await fetchSettingsBySchool(school_id);
    res.status(200).json({ success: true, data: settings });
  } catch (err) {
    next(err);
  }
};

const updateSettings = async (req, res, next) => {
  try {
    const settings = await saveSettings(req.body);
    res.status(200).json({ success: true, data: settings });
  } catch (err) {
    next(err);
  }
};

module.exports = { getSettingsBySchool, updateSettings };