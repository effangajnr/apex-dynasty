const { getAllAnnouncements, getAnnouncementById, createAnnouncement, updateAnnouncement, deleteAnnouncement } = require('./announcements.model');

const fetchAllAnnouncements = async (school_id) => {
  return await getAllAnnouncements(school_id);
};

const fetchAnnouncementById = async (id) => {
  const announcement = await getAnnouncementById(id);
  if (!announcement) throw new Error('Announcement not found');
  return announcement;
};

const addAnnouncement = async (data, posted_by) => {
  return await createAnnouncement({ ...data, posted_by });
};

const editAnnouncement = async (id, data) => {
  const announcement = await getAnnouncementById(id);
  if (!announcement) throw new Error('Announcement not found');
  return await updateAnnouncement(id, data);
};

const removeAnnouncement = async (id) => {
  const announcement = await getAnnouncementById(id);
  if (!announcement) throw new Error('Announcement not found');
  await deleteAnnouncement(id);
};

module.exports = { fetchAllAnnouncements, fetchAnnouncementById, addAnnouncement, editAnnouncement, removeAnnouncement };