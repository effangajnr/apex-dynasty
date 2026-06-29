import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import userService from '../../services/userService'
import { MdArrowBack, MdSave } from 'react-icons/md'
import { toast } from 'react-toastify'

export default function UserForm() {
  const { id }    = useParams()
  const isEdit    = Boolean(id)
  const navigate  = useNavigate()
  const [loading, setLoading] = useState(false)
  const [form, setForm]       = useState({
    full_name: '', email: '', password: '', role: '', school_id: '', is_active: true
  })

  useEffect(() => { if (isEdit) loadUser() }, [])

  const loadUser = async () => {
    try {
      const res = await userService.getById(id)
      const u   = res.data.data
      setForm({
        full_name:  u.full_name,
        email:      u.email,
        password:   '',
        role:       u.role,
        school_id:  u.school_id || '',
        is_active:  u.is_active,
      })
    } catch { toast.error('Failed to load user') }
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const data = { ...form }
      if (isEdit && !data.password) delete data.password
      if (isEdit) { await userService.update(id, data) } else { await userService.create(data) }
      toast.success(isEdit ? 'User updated successfully' : 'User created successfully')
      navigate('/users')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong')
    } finally { setLoading(false) }
  }

  return (
    <div>
      <div className="flex items-center gap-4 mb-6">
        <button onClick={() => navigate('/users')} className="p-2 hover:bg-gray-100 rounded-lg">
          <MdArrowBack className="text-xl text-gray-600" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-800">{isEdit ? 'Edit User' : 'Add User'}</h1>
        </div>
      </div>
      <div className="card max-w-lg">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">Full Name *</label>
            <input name="full_name" value={form.full_name} onChange={handleChange} className="input" required />
          </div>
          <div>
            <label className="label">Email *</label>
            <input type="email" name="email" value={form.email} onChange={handleChange} className="input" required />
          </div>
          <div>
            <label className="label">{isEdit ? 'New Password (leave blank to keep)' : 'Password *'}</label>
            <input type="password" name="password" value={form.password} onChange={handleChange} className="input" required={!isEdit} />
          </div>
          <div>
            <label className="label">Role *</label>
            <select name="role" value={form.role} onChange={handleChange} className="input" required>
              <option value="">Select role</option>
              <option value="super_admin">Super Admin</option>
              <option value="admin">Admin</option>
              <option value="principal">Principal</option>
              <option value="teacher">Teacher</option>
              <option value="staff">Staff</option>
            </select>
          </div>
          {isEdit && (
            <div className="flex items-center gap-2">
              <input type="checkbox" name="is_active" checked={form.is_active} onChange={handleChange} className="w-4 h-4" id="is_active" />
              <label htmlFor="is_active" className="text-sm text-gray-700">Active</label>
            </div>
          )}
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={() => navigate('/users')} className="btn-secondary">Cancel</button>
            <button type="submit" disabled={loading} className="btn-primary flex items-center gap-2 disabled:opacity-50">
              <MdSave className="text-lg" />{loading ? 'Saving...' : isEdit ? 'Update User' : 'Add User'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}