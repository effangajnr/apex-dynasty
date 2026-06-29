import api from './api'

const galleryService = {
  getAlbums:    (school_id) => api.get('/gallery/albums',           { params: { school_id } }),
  getAlbumById: (id)        => api.get(`/gallery/albums/${id}`),
  createAlbum:  (data)      => api.post('/gallery/albums',           data),
  updateAlbum:  (id, data)  => api.put(`/gallery/albums/${id}`,      data),
  deleteAlbum:  (id)        => api.delete(`/gallery/albums/${id}`),

  getPhotos:    (album_id)  => api.get('/gallery/photos',           { params: { album_id } }),
  uploadPhoto:  (data)      => api.post('/gallery/photos',           data),
  uploadBulk:   (data)      => api.post('/gallery/photos/bulk',      data),
  deletePhoto:  (id)        => api.delete(`/gallery/photos/${id}`),
}

export default galleryService