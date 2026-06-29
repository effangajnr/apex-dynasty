const { fetchPhotosByAlbum, fetchPhotoById, addPhoto, addBulkPhotos, editPhoto, removePhoto } = require('./galleryPhotos.service');

const getPhotosByAlbum = async (req, res, next) => {
  try {
    const { album_id } = req.query;
    const photos = await fetchPhotosByAlbum(album_id);
    res.status(200).json({ success: true, data: photos });
  } catch (err) {
    next(err);
  }
};

const getPhotoById = async (req, res, next) => {
  try {
    const photo = await fetchPhotoById(req.params.id);
    res.status(200).json({ success: true, data: photo });
  } catch (err) {
    next(err);
  }
};

const createPhoto = async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ success: false, message: 'Image is required' });
    const image_url = `/uploads/gallery/${req.file.filename}`;
    const photo = await addPhoto(req.body, image_url);
    res.status(201).json({ success: true, data: photo });
  } catch (err) {
    next(err);
  }
};

const createBulkPhotos = async (req, res, next) => {
  try {
    if (!req.files || !req.files.length) {
      return res.status(400).json({ success: false, message: 'At least one image is required' });
    }
    const { album_id, captions } = req.body;
    const parsedCaptions = captions ? JSON.parse(captions) : null;
    const photos = await addBulkPhotos(album_id, req.files, parsedCaptions);
    res.status(201).json({ success: true, data: photos });
  } catch (err) {
    next(err);
  }
};

const updatePhoto = async (req, res, next) => {
  try {
    const photo = await editPhoto(req.params.id, req.body);
    res.status(200).json({ success: true, data: photo });
  } catch (err) {
    next(err);
  }
};

const deletePhoto = async (req, res, next) => {
  try {
    await removePhoto(req.params.id);
    res.status(200).json({ success: true, message: 'Photo deleted successfully' });
  } catch (err) {
    next(err);
  }
};

module.exports = { getPhotosByAlbum, getPhotoById, createPhoto, createBulkPhotos, updatePhoto, deletePhoto };