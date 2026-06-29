import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useSchool } from '../../context/SchoolContext'
import classService from '../../services/classService'
import { MdArrowBack, MdSave } from 'react-icons/md'
import { toast } from 'react-toastify'

export default function ClassForm() {
  const { id }              = useParams()
  const isEdit              = Boolean(id)
  const navigate            = useNavigate()
  const { currentSchoolId } = useSchool()
  const [loading, setLoading] = useState(false)

  const [form, setForm] = useState({
    school_id: currentSchoolId,
    name:      '',
    arm:       '',
    level:     '',
    capacity:  40,
  })

  useEffect(() => {
    if (isEdit) loadClass()
  }, [])

  const loadClass = async () => {
    try {
      const res = await classService.getById(id)
      const c   = res.data.data
      setForm({
        school_id: c.school_id,
        name:      c.name,
        arm:       c.arm || '',
        level:     c.level || '',
        capacity:  c.capacity,
      })
    } catch {
      toast.error('Failed to load class')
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
        await classService.update(id, form)
      } else {
        await classService.create(form)
      }
      toast.success(isEdit ? 'Class updated successfully' : 'Class added successfully')
      navigate('/classes')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <div className="flex items-center gap-4 mb-6">
        <button onClick={() => navigate('/classes')} className="p-2 hover:bg-gray-100 rounded-lg">
          <MdArrowBack className="text-xl text-gray-600" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-800">{isEdit ? 'Edit Class' : 'Add Class'}</h1>
          <p className="text-gray-500 text-sm mt-1">{isEdit ? 'Update class details' : 'Create a new class'}</p>
        </div>
      </div>

      <div className="card max-w-lg">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">Class Name *</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              className="input"
              placeholder="e.g. Primary 4"
              required
            />
          </div>
          <div>
            <label className="label">Arm *</label>
            <input
              name="arm"
              value={form.arm}
              onChange={handleChange}
              className="input"
              placeholder="e.g. A"
              required
            />
          </div>
          <div>
            <label className="label">Level *</label>
            <select name="level" value={form.level} onChange={handleChange} className="input" required>
              <option value="">Select level</option>
              <option value="nursery">Nursery</option>
              <option value="primary">Primary</option>
              <option value="junior">Junior</option>
              <option value="senior">Senior</option>
            </select>
          </div>
          <div>
            <label className="label">Capacity</label>
            <input
              type="number"
              name="capacity"
              value={form.capacity}
              onChange={handleChange}
              className="input"
              min="1"
            />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={() => navigate('/classes')} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="btn-primary flex items-center gap-2 disabled:opacity-50">
              <MdSave className="text-lg" />
              {loading ? 'Saving...' : isEdit ? 'Update Class' : 'Add Class'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}