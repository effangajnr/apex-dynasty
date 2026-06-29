const pool = require('../../config/db');

const getAllAnnouncements = async (school_id) => {
  const { rows } = await pool.query(
    `SELECT a.*, 
            u.full_name AS posted_by_name
     FROM announcements a
     LEFT JOIN users u ON u.id = a.posted_by
     WHERE a.school_id = $1
     ORDER BY a.created_at DESC`,
    [school_id]
  );
  return rows;
};

const getAnnouncementById = async (id) => {
  const { rows } = await pool.query(
    `SELECT a.*, 
            u.full_name AS posted_by_name
     FROM announcements a
     LEFT JOIN users u ON u.id = a.posted_by
     WHERE a.id = $1`,
    [id]
  );
  return rows[0];
};

const createAnnouncement = async (data) => {
  const { school_id, title, body, audience, is_public, posted_by } = data;
  const { rows } = await pool.query(
    `INSERT INTO announcements (school_id, title, body, audience, is_public, posted_by)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING *`,
    [school_id, title, body, audience, is_public, posted_by]
  );
  return rows[0];
};

const updateAnnouncement = async (id, data) => {
  const { title, body, audience, is_public } = data;
  const { rows } = await pool.query(
    `UPDATE announcements
     SET title = $1, body = $2, audience = $3, is_public = $4
     WHERE id = $5
     RETURNING *`,
    [title, body, audience, is_public, id]
  );
  return rows[0];
};

const deleteAnnouncement = async (id) => {
  await pool.query('DELETE FROM announcements WHERE id = $1', [id]);
};

module.exports = { getAllAnnouncements, getAnnouncementById, createAnnouncement, updateAnnouncement, deleteAnnouncement };