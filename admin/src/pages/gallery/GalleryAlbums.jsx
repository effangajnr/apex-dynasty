import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSchool } from '../../context/SchoolContext'
import { useAuth } from '../../context/AuthContext'
import galleryService from '../../services/galleryService'
import { MdAdd, MdClose } from 'react-icons/md'
import { toast } from 'react-toastify'
import Swal from 'sweetalert2'

export default function GalleryAlbums() {
  const { currentSchoolId }   = useSchool()
  const { user }              = useAuth()
  const [albums, setAlbums]   = useState([])
  const [loading, setLoading] = useState(true)
  const [modal, setModal]     = useState(false)
  const [saving, setSaving]   = useState(false)
  const [cover, setCover]     = useState(null)
  const [preview, setPreview] = useState(null)
  const [form, setForm]       = useState({ school_id: currentSchoolId, title: '', description: '' })
  const navigate              = useNavigate()

  const canEdit = ['super_admin', 'admin'].includes(user?.role)

  useEffect(() => {
    if (!currentSchoolId) return
    load()
  }, [currentSchoolId])

  const load = async () => {
    setLoading(true)
    try {
      const res = await galleryService.getAlbums(currentSchoolId)
      setAlbums(res.data.data)
    } catch {
      toast.error('Failed to load albums')
    } finally {
      setLoading(false)
    }
  }

  const openModal = () => {
    setForm({ school_id: currentSchoolId, title: '', description: '' })
    setCover(null)
    setPreview(null)
    setModal(true)
  }

  const handleCover = (e) => {
    const file = e.target.files[0]
    if (!file) return
    setCover(file)
    setPreview(URL.createObjectURL(file))
  }

  const save = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      const formData = new FormData()
      Object.entries(form).forEach(([k, v]) => formData.append(k, v))
      if (cover) formData.append('cover', cover)
      await galleryService.createAlbum(formData)
      toast.success('Album created successfully')
      setModal(false)
      load()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create album')
    } finally {
      setSaving(false)
    }
  }

  const remove = async (id) => {
    const result = await Swal.fire({
      title: 'Delete Album?', text: 'All photos in this album will also be deleted.', icon: 'warning',
      showCancelButton: true, confirmButtonColor: '#dc2626', cancelButtonColor: '#6b7280',
      confirmButtonText: 'Yes, delete',
    })
    if (!result.isConfirmed) return
    try {
      await galleryService.deleteAlbum(id)
      toast.success('Album deleted')
      load()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Delete failed')
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Gallery</h1>
          <p className="text-gray-500 text-sm mt-1">{albums.length} albums</p>
        </div>
        {canEdit && (
          <button onClick={openModal} className="btn-primary flex items-center gap-2">
            <MdAdd className="text-lg" /> New Album
          </button>
        )}
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-48">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-700"></div>
        </div>
      ) : !albums.length ? (
        <div className="card flex items-center justify-center h-48 text-gray-400">
          No albums yet. {canEdit ? 'Create one to get started.' : ''}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {albums.map(a => (
            <div key={a.id} className="card p-0 overflow-hidden hover:shadow-md transition-shadow cursor-pointer">
              <div
                onClick={() => navigate(`/gallery/${a.id}`)}
                className="h-48 bg-gray-100 relative overflow-hidden"
              >
                {a.cover_url ? (
                  <img src={`http://localhost:4000${a.cover_url}`} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-300 text-6xl">🖼️</div>
                )}
                <div className="absolute bottom-2 right-2 bg-black bg-opacity-50 text-white text-xs px-2 py-1 rounded-full">
                  {a.photo_count} photos
                </div>
              </div>
              <div className="p-4">
                <h3
                  onClick={() => navigate(`/gallery/${a.id}`)}
                  className="text-sm font-semibold text-gray-800 hover:text-primary-700 cursor-pointer"
                >
                  {a.title}
                </h3>
                {a.description && (
                  <p className="text-xs text-gray-500 mt-1 line-clamp-2">{a.description}</p>
                )}
                <div className="flex items-center justify-between mt-3">
                  <span className="text-xs text-gray-400">
                    {new Date(a.created_at).toLocaleDateString('en-GB')}
                  </span>
                  {canEdit && (
                    <button
                      onClick={() => remove(a.id)}
                      className="p-1 text-red-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                      title="Delete album"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
                      </svg>
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create Album Modal */}
      {modal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-lg font-bold text-gray-800">New Album</h2>
              <button onClick={() => setModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <MdClose className="text-xl text-gray-500" />
              </button>
            </div>
            <form onSubmit={save} className="p-6 space-y-4">
              <div
                onClick={() => document.getElementById('cover-input').click()}
                className="h-40 bg-gray-100 rounded-xl overflow-hidden cursor-pointer flex items-center justify-center border-2 border-dashed border-gray-300 hover:border-primary-400 transition-colors"
              >
                {preview ? (
                  <img src={preview} className="w-full h-full object-cover" />
                ) : (
                  <div className="text-center text-gray-400">
                    <div className="text-4xl mb-2">🖼️</div>
                    <p className="text-sm">Click to add cover photo</p>
                  </div>
                )}
                <input id="cover-input" type="file" accept="image/*" className="hidden" onChange={handleCover} />
              </div>
              <div>
                <label className="label">Album Title *</label>
                <input
                  value={form.title}
                  onChange={e => setForm(prev => ({ ...prev, title: e.target.value }))}
                  className="input" placeholder="e.g. Sports Day 2025" required
                />
              </div>
              <div>
                <label className="label">Description</label>
                <textarea
                  value={form.description}
                  onChange={e => setForm(prev => ({ ...prev, description: e.target.value }))}
                  className="input" rows={3}
                />
              </div>
              <div className="flex justify-end gap-3">
                <button type="button" onClick={() => setModal(false)} className="btn-secondary">Cancel</button>
                <button type="submit" disabled={saving} className="btn-primary disabled:opacity-50">
                  {saving ? 'Creating...' : 'Create Album'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}