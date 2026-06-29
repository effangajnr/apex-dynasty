import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useSchool } from '../../context/SchoolContext'
import subjectService from '../../services/subjectService'
import { MdArrowBack, MdSave } from 'react-icons/md'
import { toast } from 'react-toastify'

export default function SubjectForm() {
  const { id }              = useParams()
  const isEdit              = Boolean(id)
  const navigate            = useNavigate()
  const { currentSchoolId } = useSchool()
  const [loading, setLoading] = useState(false)

  const [form, setForm] = useState({
    school_id: currentSchoolId,
    code:      '',
    name:      '',
    category:  '',
  })

  useEffect(() => {
    if (isEdit) loadSubject()
  }, [])

  const loadSubject = async () => {
    try {
      const res = await subjectService.getById(id)
      const s   = res.data.data
      setForm({
        school_id: s.school_id,
        code:      s.code,
        name:      s.name,
        category:  s.category || '',
      })
    } catch {
      toast.error('Failed to load subject')
    }
  }

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      if (isEdit) {
        await subjectService.update(id, form)
      } else {
        await subjectService.create(form)
      }
      toast.success(isEdit ? 'Subject updated successfully' : 'Subject added successfully')
      navigate('/subjects')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <div className="flex items-center gap-4 mb-6">
        <button onClick={() => navigate('/subjects')} className="p-2 hover:bg-gray-100 rounded-lg">
          <MdArrowBack className="text-xl text-gray-600" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-800">{isEdit ? 'Edit Subject' : 'Add Subject'}</h1>
          <p className="text-gray-500 text-sm mt-1">{isEdit ? 'Update subject details' : 'Create a new subject'}</p>
        </div>
      </div>

      <div className="card max-w-lg">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">Subject Code *</label>
            <input
              name="code"
              value={form.code}
              onChange={handleChange}
              className="input"
              placeholder="e.g. MTH"
              required
            />
          </div>
          <div>
            <label className="label">Subject Name *</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              className="input"
              placeholder="e.g. Mathematics"
              required
            />
          </div>
          <div>
            <label className="label">Category *</label>
            <select name="category" value={form.category} onChange={handleChange} className="input" required>
              <option value="">Select category</option>
              <option value="core">Core</option>
              <option value="elective">Elective</option>
              <option value="vocational">Vocational</option>
            </select>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={() => navigate('/subjects')} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="btn-primary flex items-center gap-2 disabled:opacity-50">
              <MdSave className="text-lg" />
              {loading ? 'Saving...' : isEdit ? 'Update Subject' : 'Add Subject'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}