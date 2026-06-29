import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useSchool } from '../../context/SchoolContext'
import studentService from '../../services/studentService'
import api from '../../services/api'
import { MdArrowBack, MdSave } from 'react-icons/md'
import { toast } from 'react-toastify'

export default function StudentForm() {
  const { id }              = useParams()
  const isEdit              = Boolean(id)
  const navigate            = useNavigate()
  const { currentSchoolId } = useSchool()

  const [classes, setClasses] = useState([])
  const [parents, setParents] = useState([])
  const [loading, setLoading] = useState(false)
  const [photo, setPhoto]     = useState(null)
  const [preview, setPreview] = useState(null)

  const [form, setForm] = useState({
    school_id:        currentSchoolId,
    first_name:       '',
    last_name:        '',
    middle_name:      '',
    gender:           '',
    date_of_birth:    '',
    current_class_id: '',
    parent_id:        '',
    address:          '',
    state_of_origin:  '',
    religion:         '',
    date_admitted:    '',
    is_active:        true,
  })

  useEffect(() => {
    loadDependencies()
    if (isEdit) loadStudent()
  }, [])

  const loadDependencies = async () => {
    try {
      const [classRes, parentRes] = await Promise.all([
        api.get('/classes', { params: { school_id: currentSchoolId } }),
        api.get('/parents', { params: { school_id: currentSchoolId } }),
      ])
      setClasses(classRes.data.data)
      setParents(parentRes.data.data)
    } catch {
      toast.error('Failed to load form dependencies')
    }
  }

  const loadStudent = async () => {
    try {
      const res = await studentService.getById(id)
      const s   = res.data.data
      setForm({
        school_id:        s.school_id,
        first_name:       s.first_name,
        last_name:        s.last_name,
        middle_name:      s.middle_name || '',
        gender:           s.gender || '',
        date_of_birth:    s.date_of_birth?.split('T')[0] || '',
        current_class_id: s.current_class_id || '',
        parent_id:        s.parent_id || '',
        address:          s.address || '',
        state_of_origin:  s.state_of_origin || '',
        religion:         s.religion || '',
        date_admitted:    s.date_admitted?.split('T')[0] || '',
        is_active:        s.is_active,
      })
      if (s.photo_url) setPreview(`http://localhost:4000${s.photo_url}`)
    } catch {
      toast.error('Failed to load student')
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
        await studentService.update(id, formData)
      } else {
        await studentService.create(formData)
      }
      toast.success(isEdit ? 'Student updated successfully' : 'Student added successfully')
      navigate('/students')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <div className="flex items-center gap-4 mb-6">
        <button onClick={() => navigate('/students')} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <MdArrowBack className="text-xl text-gray-600" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-800">{isEdit ? 'Edit Student' : 'Add Student'}</h1>
          <p className="text-gray-500 text-sm mt-1">{isEdit ? 'Update student information' : 'Register a new student'}</p>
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
            <label className="btn-secondary cursor-pointer text-center">
              Choose Photo
              <input type="file" accept="image/*" className="hidden" onChange={handlePhoto} />
            </label>
          </div>

          {/* Form Fields */}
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
                <label className="label">Middle Name</label>
                <input name="middle_name" value={form.middle_name} onChange={handleChange} className="input" />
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
                <label className="label">Date of Birth *</label>
                <input type="date" name="date_of_birth" value={form.date_of_birth} onChange={handleChange} className="input" required />
              </div>
              <div>
                <label className="label">Date Admitted</label>
                <input type="date" name="date_admitted" value={form.date_admitted} onChange={handleChange} className="input" />
              </div>
              <div>
                <label className="label">Class *</label>
                <select name="current_class_id" value={form.current_class_id} onChange={handleChange} className="input" required>
                  <option value="">Select class</option>
                  {classes.map(c => (
                    <option key={c.id} value={c.id}>{c.name} {c.arm}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label">Parent / Guardian *</label>
                <select name="parent_id" value={form.parent_id} onChange={handleChange} className="input" required>
                  <option value="">Select parent</option>
                  {parents.map(p => (
                    <option key={p.id} value={p.id}>{p.first_name} {p.last_name} ({p.relationship})</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label">State of Origin</label>
                <input name="state_of_origin" value={form.state_of_origin} onChange={handleChange} className="input" />
              </div>
              <div>
                <label className="label">Religion</label>
                <input name="religion" value={form.religion} onChange={handleChange} className="input" />
              </div>
              <div className="md:col-span-2">
                <label className="label">Address</label>
                <textarea name="address" value={form.address} onChange={handleChange} className="input" rows={3} />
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
          <button type="button" onClick={() => navigate('/students')} className="btn-secondary">Cancel</button>
          <button type="submit" disabled={loading} className="btn-primary flex items-center gap-2 disabled:opacity-50">
            <MdSave className="text-lg" />
            {loading ? 'Saving...' : isEdit ? 'Update Student' : 'Add Student'}
          </button>
        </div>
      </form>
    </div>
  )
}