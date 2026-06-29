const { getSettingsBySchool, createOrUpdateSettings } = require('./settings.model');

const fetchSettingsBySchool = async (school_id) => {
  const settings = await getSettingsBySchool(school_id);
  if (!settings) throw new Error('Settings not found for this school');
  return settings;
};

const saveSettings = async (data) => {
  if (!data.school_id) throw new Error('School is required');
  if (!data.academic_year) throw new Error('Academic year is required');
  if (!data.current_term) throw new Error('Current term is required');
  return await createOrUpdateSettings(data);
};

module.exports = { fetchSettingsBySchool, saveSettings };