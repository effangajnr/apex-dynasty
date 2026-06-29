const { getPhotosByAlbum, getPhotoById, createPhoto, bulkCreatePhotos, updatePhoto, deletePhoto } = require('./galleryPhotos.model');
const { getAlbumById } = require('../albums/galleryAlbums.model');

const fetchPhotosByAlbum = async (album_id) => {
  const album = await getAlbumById(album_id);
  if (!album) throw new Error('Album not found');
  return await getPhotosByAlbum(album_id);
};

const fetchPhotoById = async (id) => {
  const photo = await getPhotoById(id);
  if (!photo) throw new Error('Photo not found');
  return photo;
};

const addPhoto = async (data, image_url) => {
  const album = await getAlbumById(data.album_id);
  if (!album) throw new Error('Album not found');
  return await createPhoto({ ...data, image_url });
};

const addBulkPhotos = async (album_id, files, captions) => {
  const album = await getAlbumById(album_id);
  if (!album) throw new Error('Album not found');

  const photos = files.map((file, index) => ({
    album_id,
    image_url: `/uploads/gallery/${file.filename}`,
    caption: captions ? captions[index] : null,
  }));

  return await bulkCreatePhotos(photos);
};

const editPhoto = async (id, data) => {
  const photo = await getPhotoById(id);
  if (!photo) throw new Error('Photo not found');
  return await updatePhoto(id, data);
};

const removePhoto = async (id) => {
  const photo = await getPhotoById(id);
  if (!photo) throw new Error('Photo not found');
  await deletePhoto(id);
};

module.exports = { fetchPhotosByAlbum, fetchPhotoById, addPhoto, addBulkPhotos, editPhoto, removePhoto };