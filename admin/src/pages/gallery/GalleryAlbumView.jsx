import { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import galleryService from '../../services/galleryService'
import { MdArrowBack, MdAdd, MdClose } from 'react-icons/md'
import { toast } from 'react-toastify'
import Swal from 'sweetalert2'

export default function GalleryAlbumView() {
  const { id }                    = useParams()
  const navigate                  = useNavigate()
  const { user }                  = useAuth()
  const [album, setAlbum]         = useState(null)
  const [photos, setPhotos]       = useState([])
  const [loading, setLoading]     = useState(true)
  const [uploading, setUploading] = useState(false)
  const [lightbox, setLightbox]   = useState(null)
  const fileRef                   = useRef()

  const canEdit = ['super_admin', 'admin'].includes(user?.role)

  useEffect(() => {
    load()
    loadPhotos()
  }, [id])

  const load = async () => {
    try {
      const res = await galleryService.getAlbumById(id)
      setAlbum(res.data.data)
    } catch {
      toast.error('Failed to load album')
    }
  }

  const loadPhotos = async () => {
    setLoading(true)
    try {
      const res = await galleryService.getPhotos(id)
      setPhotos(res.data.data)
    } catch {
      toast.error('Failed to load photos')
    } finally {
      setLoading(false)
    }
  }

  const handleUpload = async (e) => {
    const files = Array.from(e.target.files)
    if (!files.length) return
    setUploading(true)
    try {
      const formData = new FormData()
      files.forEach(f => formData.append('images', f))
      formData.append('album_id', id)
      await galleryService.uploadBulk(formData)
      toast.success(`${files.length} photo(s) uploaded successfully`)
      loadPhotos()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Upload failed')
    } finally {
      setUploading(false)
      e.target.value = ''
    }
  }

  const removePhoto = async (photoId) => {
    const result = await Swal.fire({
      title: 'Delete Photo?', text: 'This action cannot be undone.', icon: 'warning',
      showCancelButton: true, confirmButtonColor: '#dc2626', cancelButtonColor: '#6b7280',
      confirmButtonText: 'Yes, delete',
    })
    if (!result.isConfirmed) return
    try {
      await galleryService.deletePhoto(photoId)
      toast.success('Photo deleted')
      loadPhotos()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Delete failed')
    }
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/gallery')} className="p-2 hover:bg-gray-100 rounded-lg">
            <MdArrowBack className="text-xl text-gray-600" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-800">{album?.title || 'Album'}</h1>
            <p className="text-gray-500 text-sm mt-1">{photos.length} photos</p>
          </div>
        </div>
        {canEdit && (
          <div>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={handleUpload}
            />
            <button
              onClick={() => fileRef.current.click()}
              disabled={uploading}
              className="btn-primary flex items-center gap-2 disabled:opacity-50"
            >
              <MdAdd className="text-lg" />
              {uploading ? 'Uploading...' : 'Add Photos'}
            </button>
          </div>
        )}
      </div>

      {album?.description && (
        <p className="text-gray-500 text-sm mb-6">{album.description}</p>
      )}

      {/* Photos Grid */}
      {loading ? (
        <div className="flex items-center justify-center h-48">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-700"></div>
        </div>
      ) : !photos.length ? (
        <div
          onClick={canEdit ? () => fileRef.current.click() : undefined}
          className={`card flex flex-col items-center justify-center h-64 text-gray-400 border-2 border-dashed border-gray-200 transition-colors ${canEdit ? 'cursor-pointer hover:bg-gray-50' : ''}`}
        >
          <div className="text-6xl mb-3">📷</div>
          <p className="text-sm">{canEdit ? 'Click to upload photos' : 'No photos yet'}</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {photos.map(p => (
            <div key={p.id} className="relative group rounded-xl overflow-hidden bg-gray-100 aspect-square">
              <img
                src={`http://localhost:4000${p.image_url}`}
                className="w-full h-full object-cover cursor-pointer"
                onClick={() => setLightbox(p)}
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all">
                {canEdit && (
                  <button
                    onClick={() => removePhoto(p.id)}
                    className="absolute top-2 right-2 p-1 bg-red-600 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <MdClose className="text-sm" />
                  </button>
                )}
              </div>
              {p.caption && (
                <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 text-white text-xs p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  {p.caption}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-4 right-4 p-2 text-white hover:bg-white hover:bg-opacity-20 rounded-lg"
          >
            <MdClose className="text-2xl" />
          </button>
          <img
            src={`http://localhost:4000${lightbox.image_url}`}
            className="max-w-full max-h-full object-contain rounded-lg"
            onClick={e => e.stopPropagation()}
          />
          {lightbox.caption && (
            <p className="absolute bottom-6 text-white text-sm text-center">{lightbox.caption}</p>
          )}
        </div>
      )}
    </div>
  )
}