import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useSchool } from '../../context/SchoolContext'
import announcementService from '../../services/announcementService'
import { MdArrowBack, MdSave } from 'react-icons/md'
import { toast } from 'react-toastify'

export default function AnnouncementForm() {
  const { id }              = useParams()
  const isEdit              = Boolean(id)
  const navigate            = useNavigate()
  const { currentSchoolId } = useSchool()
  const [loading, setLoading] = useState(false)
  const [form, setForm]       = useState({
    school_id: currentSchoolId, title: '', body: '', audience: 'all', is_public: true
  })

  useEffect(() => { if (isEdit) loadAnnouncement() }, [])

  const loadAnnouncement = async () => {
    try {
      const res = await announcementService.getById(id)
      const a   = res.data.data
      setForm({ school_id: a.school_id, title: a.title, body: a.body, audience: a.audience, is_public: a.is_public })
    } catch { toast.error('Failed to load announcement') }
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      if (isEdit) { await announcementService.update(id, form) } else { await announcementService.create(form) }
      toast.success(isEdit ? 'Announcement updated' : 'Announcement published')
      navigate('/announcements')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong')
    } finally { setLoading(false) }
  }

  return (
    <div>
      <div className="flex items-center gap-4 mb-6">
        <button onClick={() => navigate('/announcements')} className="p-2 hover:bg-gray-100 rounded-lg">
          <MdArrowBack className="text-xl text-gray-600" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-800">{isEdit ? 'Edit Announcement' : 'New Announcement'}</h1>
        </div>
      </div>
      <div className="card max-w-2xl">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div><label className="label">Title *</label><input name="title" value={form.title} onChange={handleChange} className="input" required /></div>
          <div><label className="label">Body *</label><textarea name="body" value={form.body} onChange={handleChange} className="input" rows={6} required /></div>
          <div>
            <label className="label">Audience *</label>
            <select name="audience" value={form.audience} onChange={handleChange} className="input">
              <option value="all">All</option>
              <option value="parents">Parents</option>
              <option value="staff">Staff</option>
              <option value="students">Students</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
            <input type="checkbox" name="is_public" checked={form.is_public} onChange={handleChange} className="w-4 h-4" id="is_public" />
            <label htmlFor="is_public" className="text-sm text-gray-700">Make public (visible on school website)</label>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={() => navigate('/announcements')} className="btn-secondary">Cancel</button>
            <button type="submit" disabled={loading} className="btn-primary flex items-center gap-2 disabled:opacity-50">
              <MdSave className="text-lg" />{loading ? 'Saving...' : isEdit ? 'Update' : 'Publish'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}