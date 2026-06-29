const { getAllAlbums, getAlbumById, createAlbum, updateAlbum, deleteAlbum } = require('./galleryAlbums.model');

const fetchAllAlbums = async (school_id) => {
  return await getAllAlbums(school_id);
};

const fetchAlbumById = async (id) => {
  const album = await getAlbumById(id);
  if (!album) throw new Error('Album not found');
  return album;
};

const addAlbum = async (data, cover_url) => {
  return await createAlbum({ ...data, cover_url });
};

const editAlbum = async (id, data, cover_url) => {
  const album = await getAlbumById(id);
  if (!album) throw new Error('Album not found');
  return await updateAlbum(id, {
    ...data,
    cover_url: cover_url || album.cover_url,
  });
};

const removeAlbum = async (id) => {
  const album = await getAlbumById(id);
  if (!album) throw new Error('Album not found');
  await deleteAlbum(id);
};

module.exports = { fetchAllAlbums, fetchAlbumById, addAlbum, editAlbum, removeAlbum };