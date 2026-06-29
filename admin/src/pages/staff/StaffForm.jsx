import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useSchool } from '../../context/SchoolContext'
import staffService from '../../services/staffService'
import { MdArrowBack, MdSave } from 'react-icons/md'
import { toast } from 'react-toastify'

export default function StaffForm() {
  const { id }              = useParams()
  const isEdit              = Boolean(id)
  const navigate            = useNavigate()
  const { currentSchoolId } = useSchool()
  const [loading, setLoading] = useState(false)
  const [photo, setPhoto]     = useState(null)
  const [preview, setPreview] = useState(null)

  const [form, setForm] = useState({
    school_id:     currentSchoolId,
    first_name:    '',
    last_name:     '',
    gender:        '',
    date_of_birth: '',
    phone:         '',
    email:         '',
    role:          '',
    department:    '',
    qualification: '',
    date_hired:    '',
    is_active:     true,
  })

  useEffect(() => {
    if (isEdit) loadStaff()
  }, [])

  const loadStaff = async () => {
    try {
      const res = await staffService.getById(id)
      const s   = res.data.data
      setForm({
        school_id:     s.school_id,
        first_name:    s.first_name,
        last_name:     s.last_name,
        gender:        s.gender || '',
        date_of_birth: s.date_of_birth?.split('T')[0] || '',
        phone:         s.phone || '',
        email:         s.email || '',
        role:          s.role || '',
        department:    s.department || '',
        qualification: s.qualification || '',
        date_hired:    s.date_hired?.split('T')[0] || '',
        is_active:     s.is_active,
      })
      if (s.photo_url) setPreview(`http://localhost:4000${s.photo_url}`)
    } catch {
      toast.error('Failed to load staff')
    }
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
  }

  const handlePhoto = (e) => {
    const file = e.target.files[0]
    if (!file) return
    setPhoto(file)
    setPreview(URL.createObjectURL(file))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const formData = new FormData()
      Object.entries(form).forEach(([k, v]) => formData.append(k, v))
      if (photo) formData.append('photo', photo)
      if (isEdit) {
        await staffService.update(id, formData)
      } else {
        await staffService.create(formData)
      }
      toast.success(isEdit ? 'Staff updated successfully' : 'Staff added successfully')
      navigate('/staff')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <div className="flex items-center gap-4 mb-6">
        <button onClick={() => navigate('/staff')} className="p-2 hover:bg-gray-100 rounded-lg">
          <MdArrowBack className="text-xl text-gray-600" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-800">{isEdit ? 'Edit Staff' : 'Add Staff'}</h1>
          <p className="text-gray-500 text-sm mt-1">{isEdit ? 'Update staff information' : 'Register a new staff member'}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Photo */}
          <div className="card flex flex-col items-center gap-4">
            <div className="w-32 h-32 rounded-full bg-gray-100 overflow-hidden border-4 border-primary-100">
              {preview ? (
                <img src={preview} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400 text-4xl">👤</div>
              )}
            </div>
            <label className="btn-secondary cursor-pointer">
              Choose Photo
              <input type="file" accept="image/*" className="hidden" onChange={handlePhoto} />
            </label>
          </div>

          {/* Fields */}
          <div className="lg:col-span-2 card">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="label">First Name *</label>
                <input name="first_name" value={form.first_name} onChange={handleChange} className="input" required />
              </div>
              <div>
                <label className="label">Last Name *</label>
                <input name="last_name" value={form.last_name} onChange={handleChange} className="input" required />
              </div>
              <div>
                <label className="label">Gender *</label>
                <select name="gender" value={form.gender} onChange={handleChange} className="input" required>
                  <option value="">Select gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </div>
              <div>
                <label className="label">Date of Birth</label>
                <input type="date" name="date_of_birth" value={form.date_of_birth} onChange={handleChange} className="input" />
              </div>
              <div>
                <label className="label">Phone *</label>
                <input name="phone" value={form.phone} onChange={handleChange} className="input" required />
              </div>
              <div>
                <label className="label">Email *</label>
                <input type="email" name="email" value={form.email} onChange={handleChange} className="input" required />
              </div>
              <div>
                <label className="label">Role *</label>
                <select name="role" value={form.role} onChange={handleChange} className="input" required>
                  <option value="">Select role</option>
                  <option value="teacher">Teacher</option>
                  <option value="bursar">Bursar</option>
                  <option value="admin">Admin</option>
                  <option value="support">Support</option>
                </select>
              </div>
              <div>
                <label className="label">Department</label>
                <input name="department" value={form.department} onChange={handleChange} className="input" />
              </div>
              <div>
                <label className="label">Qualification</label>
                <input name="qualification" value={form.qualification} onChange={handleChange} className="input" />
              </div>
              <div>
                <label className="label">Date Hired *</label>
                <input type="date" name="date_hired" value={form.date_hired} onChange={handleChange} className="input" required />
              </div>
              {isEdit && (
                <div className="flex items-center gap-2">
                  <input type="checkbox" name="is_active" checked={form.is_active} onChange={handleChange} className="w-4 h-4" id="is_active" />
                  <label htmlFor="is_active" className="text-sm text-gray-700">Active</label>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3 mt-6">
          <button type="button" onClick={() => navigate('/staff')} className="btn-secondary">Cancel</button>
          <button type="submit" disabled={loading} className="btn-primary flex items-center gap-2 disabled:opacity-50">
            <MdSave className="text-lg" />
            {loading ? 'Saving...' : isEdit ? 'Update Staff' : 'Add Staff'}
          </button>
        </div>
      </form>
    </div>
  )
}