const pool = require('../../../config/db');

const getPhotosByAlbum = async (album_id) => {
  const { rows } = await pool.query(
    `SELECT * FROM gallery_photos
     WHERE album_id = $1
     ORDER BY created_at DESC`,
    [album_id]
  );
  return rows;
};

const getPhotoById = async (id) => {
  const { rows } = await pool.query(
    'SELECT * FROM gallery_photos WHERE id = $1',
    [id]
  );
  return rows[0];
};

const createPhoto = async (data) => {
  const { album_id, image_url, caption } = data;
  const { rows } = await pool.query(
    `INSERT INTO gallery_photos (album_id, image_url, caption)
     VALUES ($1, $2, $3)
     RETURNING *`,
    [album_id, image_url, caption]
  );
  return rows[0];
};

const bulkCreatePhotos = async (photos) => {
  const results = [];
  for (const photo of photos) {
    const row = await createPhoto(photo);
    results.push(row);
  }
  return results;
};

const updatePhoto = async (id, data) => {
  const { caption } = data;
  const { rows } = await pool.query(
    `UPDATE gallery_photos SET caption = $1
     WHERE id = $2
     RETURNING *`,
    [caption, id]
  );
  return rows[0];
};

const deletePhoto = async (id) => {
  await pool.query('DELETE FROM gallery_photos WHERE id = $1', [id]);
};

module.exports = { getPhotosByAlbum, getPhotoById, createPhoto, bulkCreatePhotos, updatePhoto, deletePhoto };