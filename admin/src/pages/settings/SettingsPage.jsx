import { useState, useEffect } from 'react'
import { useSchool } from '../../context/SchoolContext'
import settingService from '../../services/settingService'
import { MdSave } from 'react-icons/md'
import { toast } from 'react-toastify'

export default function SettingsPage() {
  const { currentSchoolId, currentSchool } = useSchool()
  const [loading, setLoading]   = useState(false)
  const [fetching, setFetching] = useState(true)

  const [form, setForm] = useState({
    school_id:       currentSchoolId,
    academic_year:   '',
    current_term:    '',
    motto:           '',
    primary_color:   '',
    secondary_color: '',
  })

  useEffect(() => {
    if (currentSchoolId) load()
  }, [currentSchoolId])

  const load = async () => {
    setFetching(true)
    try {
      const res = await settingService.get(currentSchoolId)
      if (res.data.data) {
        const s = res.data.data
        setForm({
          school_id:       currentSchoolId,
          academic_year:   s.academic_year   || '',
          current_term:    s.current_term    || '',
          motto:           s.motto           || '',
          primary_color:   s.primary_color   || '#1e3a5f',
          secondary_color: s.secondary_color || '#f5a623',
        })
      } else {
        setForm(prev => ({
          ...prev,
          school_id:       currentSchoolId,
          primary_color:   '#1e3a5f',
          secondary_color: '#f5a623',
        }))
      }
    } catch {
      setForm(prev => ({ ...prev, school_id: currentSchoolId }))
    } finally {
      setFetching(false)
    }
  }

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await settingService.save(form)
      toast.success('Settings saved successfully')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save settings')
    } finally {
      setLoading(false)
    }
  }

  if (fetching) return (
    <div className="flex items-center justify-center h-64">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-700"></div>
    </div>
  )

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Settings</h1>
        <p className="text-gray-500 text-sm mt-1">{currentSchool?.name}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Academic Settings */}
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Academic Calendar</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="label">Academic Year *</label>
              <input
                name="academic_year"
                value={form.academic_year}
                onChange={handleChange}
                className="input"
                placeholder="e.g. 2025/2026"
                required
              />
            </div>
            <div>
              <label className="label">Current Term *</label>
              <select name="current_term" value={form.current_term} onChange={handleChange} className="input" required>
                <option value="">Select term</option>
                <option value="First">First Term</option>
                <option value="Second">Second Term</option>
                <option value="Third">Third Term</option>
              </select>
            </div>
            <div>
              <label className="label">School Motto</label>
              <input
                name="motto"
                value={form.motto}
                onChange={handleChange}
                className="input"
                placeholder="e.g. Excellence in Education"
              />
            </div>

            {/* Colors */}
            <div>
              <h3 className="text-sm font-semibold text-gray-700 mb-3">Brand Colors</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">Primary Color</label>
                  <div className="flex items-center gap-3">
                    <input
                      type="color"
                      name="primary_color"
                      value={form.primary_color || '#1e3a5f'}
                      onChange={handleChange}
                      className="w-10 h-10 rounded cursor-pointer border border-gray-300 p-0.5"
                    />
                    <span className="text-sm text-gray-600 font-mono">{form.primary_color || '#1e3a5f'}</span>
                  </div>
                </div>
                <div>
                  <label className="label">Secondary Color</label>
                  <div className="flex items-center gap-3">
                    <input
                      type="color"
                      name="secondary_color"
                      value={form.secondary_color || '#f5a623'}
                      onChange={handleChange}
                      className="w-10 h-10 rounded cursor-pointer border border-gray-300 p-0.5"
                    />
                    <span className="text-sm text-gray-600 font-mono">{form.secondary_color || '#f5a623'}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                disabled={loading}
                className="btn-primary flex items-center gap-2 disabled:opacity-50"
              >
                <MdSave className="text-lg" />
                {loading ? 'Saving...' : 'Save Settings'}
              </button>
            </div>
          </form>
        </div>

        {/* School Info Preview */}
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">School Information</h2>
          <div className="space-y-3">
            <div>
              <p className="text-xs text-gray-500 uppercase font-medium">School Name</p>
              <p className="text-sm text-gray-800 mt-1 font-medium">{currentSchool?.name || '-'}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase font-medium">Abbreviation</p>
              <p className="text-sm text-gray-800 mt-1">{currentSchool?.abbreviation || '-'}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase font-medium">Staff Code</p>
              <p className="text-sm text-gray-800 mt-1">{currentSchool?.staff_code || '-'}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase font-medium">Email</p>
              <p className="text-sm text-gray-800 mt-1">{currentSchool?.email || '-'}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase font-medium">Phone</p>
              <p className="text-sm text-gray-800 mt-1">{currentSchool?.phone || '-'}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase font-medium">Address</p>
              <p className="text-sm text-gray-800 mt-1">{currentSchool?.address || '-'}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase font-medium">Current Academic Year</p>
              <p className="text-sm text-gray-800 mt-1 font-medium">{form.academic_year || '-'}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase font-medium">Current Term</p>
              <p className="text-sm text-gray-800 mt-1">{form.current_term ? `${form.current_term} Term` : '-'}</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}