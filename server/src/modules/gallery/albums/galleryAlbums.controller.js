const { fetchAllAlbums, fetchAlbumById, addAlbum, editAlbum, removeAlbum } = require('./galleryAlbums.service');

const getAllAlbums = async (req, res, next) => {
  try {
    const { school_id } = req.query;
    const albums = await fetchAllAlbums(school_id);
    res.status(200).json({ success: true, data: albums });
  } catch (err) {
    next(err);
  }
};

const getAlbumById = async (req, res, next) => {
  try {
    const album = await fetchAlbumById(req.params.id);
    res.status(200).json({ success: true, data: album });
  } catch (err) {
    next(err);
  }
};

const createAlbum = async (req, res, next) => {
  try {
    const cover_url = req.file ? `/uploads/gallery/${req.file.filename}` : null;
    const album = await addAlbum(req.body, cover_url);
    res.status(201).json({ success: true, data: album });
  } catch (err) {
    next(err);
  }
};

const updateAlbum = async (req, res, next) => {
  try {
    const cover_url = req.file ? `/uploads/gallery/${req.file.filename}` : null;
    const album = await editAlbum(req.params.id, req.body, cover_url);
    res.status(200).json({ success: true, data: album });
  } catch (err) {
    next(err);
  }
};

const deleteAlbum = async (req, res, next) => {
  try {
    await removeAlbum(req.params.id);
    res.status(200).json({ success: true, message: 'Album deleted successfully' });
  } catch (err) {
    next(err);
  }
};

module.exports = { getAllAlbums, getAlbumById, createAlbum, updateAlbum, deleteAlbum };