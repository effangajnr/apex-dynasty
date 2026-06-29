import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useSchool } from '../../context/SchoolContext'
import parentService from '../../services/parentService'
import { MdArrowBack, MdSave } from 'react-icons/md'
import { toast } from 'react-toastify'

export default function ParentForm() {
  const { id }              = useParams()
  const isEdit              = Boolean(id)
  const navigate            = useNavigate()
  const { currentSchoolId } = useSchool()
  const [loading, setLoading] = useState(false)
  const [form, setForm]       = useState({
    school_id: currentSchoolId, first_name: '', last_name: '',
    relationship: '', phone: '', email: '', occupation: '', address: ''
  })

  useEffect(() => { if (isEdit) loadParent() }, [])

  const loadParent = async () => {
    try {
      const res = await parentService.getById(id)
      const p   = res.data.data
      setForm({
        school_id: p.school_id, first_name: p.first_name, last_name: p.last_name,
        relationship: p.relationship || '', phone: p.phone || '',
        email: p.email || '', occupation: p.occupation || '', address: p.address || ''
      })
    } catch { toast.error('Failed to load parent') }
  }

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      if (isEdit) { await parentService.update(id, form) } else { await parentService.create(form) }
      toast.success(isEdit ? 'Parent updated successfully' : 'Parent added successfully')
      navigate('/parents')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong')
    } finally { setLoading(false) }
  }

  return (
    <div>
      <div className="flex items-center gap-4 mb-6">
        <button onClick={() => navigate('/parents')} className="p-2 hover:bg-gray-100 rounded-lg">
          <MdArrowBack className="text-xl text-gray-600" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-800">{isEdit ? 'Edit Parent' : 'Add Parent'}</h1>
          <p className="text-gray-500 text-sm mt-1">{isEdit ? 'Update parent information' : 'Register a new parent'}</p>
        </div>
      </div>
      <div className="card max-w-2xl">
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div><label className="label">First Name *</label><input name="first_name" value={form.first_name} onChange={handleChange} className="input" required /></div>
            <div><label className="label">Last Name *</label><input name="last_name" value={form.last_name} onChange={handleChange} className="input" required /></div>
            <div>
              <label className="label">Relationship *</label>
              <select name="relationship" value={form.relationship} onChange={handleChange} className="input" required>
                <option value="">Select relationship</option>
                <option value="father">Father</option>
                <option value="mother">Mother</option>
                <option value="guardian">Guardian</option>
              </select>
            </div>
            <div><label className="label">Phone *</label><input name="phone" value={form.phone} onChange={handleChange} className="input" required /></div>
            <div><label className="label">Email</label><input type="email" name="email" value={form.email} onChange={handleChange} className="input" /></div>
            <div><label className="label">Occupation</label><input name="occupation" value={form.occupation} onChange={handleChange} className="input" /></div>
            <div className="md:col-span-2"><label className="label">Address</label><textarea name="address" value={form.address} onChange={handleChange} className="input" rows={3} /></div>
          </div>
          <div className="flex justify-end gap-3 mt-6">
            <button type="button" onClick={() => navigate('/parents')} className="btn-secondary">Cancel</button>
            <button type="submit" disabled={loading} className="btn-primary flex items-center gap-2 disabled:opacity-50">
              <MdSave className="text-lg" />{loading ? 'Saving...' : isEdit ? 'Update Parent' : 'Add Parent'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}