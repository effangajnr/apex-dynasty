const { fetchAllAnnouncements, fetchAnnouncementById, addAnnouncement, editAnnouncement, removeAnnouncement } = require('./announcements.service');

const getAllAnnouncements = async (req, res, next) => {
  try {
    const { school_id } = req.query;
    const announcements = await fetchAllAnnouncements(school_id);
    res.status(200).json({ success: true, data: announcements });
  } catch (err) {
    next(err);
  }
};

const getAnnouncementById = async (req, res, next) => {
  try {
    const announcement = await fetchAnnouncementById(req.params.id);
    res.status(200).json({ success: true, data: announcement });
  } catch (err) {
    next(err);
  }
};

const createAnnouncement = async (req, res, next) => {
  try {
    const announcement = await addAnnouncement(req.body, req.user.id);
    res.status(201).json({ success: true, data: announcement });
  } catch (err) {
    next(err);
  }
};

const updateAnnouncement = async (req, res, next) => {
  try {
    const announcement = await editAnnouncement(req.params.id, req.body);
    res.status(200).json({ success: true, data: announcement });
  } catch (err) {
    next(err);
  }
};

const deleteAnnouncement = async (req, res, next) => {
  try {
    await removeAnnouncement(req.params.id);
    res.status(200).json({ success: true, message: 'Announcement deleted successfully' });
  } catch (err) {
    next(err);
  }
};

module.exports = { getAllAnnouncements, getAnnouncementById, createAnnouncement, updateAnnouncement, deleteAnnouncement };