const pool = require('../../../config/db');

const getAllAlbums = async (school_id) => {
  const { rows } = await pool.query(
    `SELECT ga.*,
            COUNT(gp.id)::int AS photo_count
     FROM gallery_albums ga
     LEFT JOIN gallery_photos gp ON gp.album_id = ga.id
     WHERE ga.school_id = $1
     GROUP BY ga.id
     ORDER BY ga.created_at DESC`,
    [school_id]
  );
  return rows;
};

const getAlbumById = async (id) => {
  const { rows } = await pool.query(
    `SELECT ga.*,
            COUNT(gp.id)::int AS photo_count
     FROM gallery_albums ga
     LEFT JOIN gallery_photos gp ON gp.album_id = ga.id
     WHERE ga.id = $1
     GROUP BY ga.id`,
    [id]
  );
  return rows[0];
};

const createAlbum = async (data) => {
  const { school_id, title, description, cover_url } = data;
  const { rows } = await pool.query(
    `INSERT INTO gallery_albums (school_id, title, description, cover_url)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [school_id, title, description, cover_url]
  );
  return rows[0];
};

const updateAlbum = async (id, data) => {
  const { title, description, cover_url } = data;
  const { rows } = await pool.query(
    `UPDATE gallery_albums
     SET title = $1, description = $2, cover_url = $3
     WHERE id = $4
     RETURNING *`,
    [title, description, cover_url, id]
  );
  return rows[0];
};

const deleteAlbum = async (id) => {
  await pool.query('DELETE FROM gallery_albums WHERE id = $1', [id]);
};

module.exports = { getAllAlbums, getAlbumById, createAlbum, updateAlbum, deleteAlbum };