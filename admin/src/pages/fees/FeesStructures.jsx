import { useState, useEffect } from 'react'
import { useSchool } from '../../context/SchoolContext'
import feeService from '../../services/feeService'
import classService from '../../services/classService'
import settingService from '../../services/settingService'
import { MdAdd, MdClose } from 'react-icons/md'
import { toast } from 'react-toastify'
import Swal from 'sweetalert2'
import FeesNav from './FeesNav.jsx'

export default function FeesStructures() {
  const { currentSchoolId }         = useSchool()
  const [structures, setStructures] = useState([])
  const [categories, setCategories] = useState([])
  const [classes, setClasses]       = useState([])
  const [settings, setSettings]     = useState(null)
  const [loading, setLoading]       = useState(true)
  const [modal, setModal]           = useState(false)
  const [saving, setSaving]         = useState(false)
  const [form, setForm]             = useState({
    school_id: currentSchoolId, class_id: '', fee_category_id: '',
    academic_year: '', term: 'First', amount: '', description: ''
  })

  useEffect(() => {
    if (!currentSchoolId) return
    load()
    loadCategories()
    loadClasses()
    loadSettings()
  }, [currentSchoolId])

  const load = async () => {
    setLoading(true)
    try {
      const res = await feeService.getStructures(currentSchoolId)
      setStructures(res.data.data)
    } catch {
      toast.error('Failed to load structures')
    } finally {
      setLoading(false)
    }
  }

  const loadCategories = async () => {
    try {
      const res = await feeService.getCategories(currentSchoolId)
      setCategories(res.data.data)
    } catch { }
  }

  const loadClasses = async () => {
    try {
      const res = await classService.getAll(currentSchoolId)
      setClasses(res.data.data)
    } catch { }
  }

  const loadSettings = async () => {
    try {
      const res = await settingService.get(currentSchoolId)
      if (res.data.data) {
        setSettings(res.data.data)
        setForm(prev => ({
          ...prev,
          academic_year: res.data.data.academic_year,
          term:          res.data.data.current_term,
        }))
      }
    } catch { }
  }

  const yearOptions = () => {
    if (!settings?.academic_year) return []
    const years = [settings.academic_year]
    const start = parseInt(settings.academic_year.split('/')[0])
    for (let i = 1; i <= 3; i++) years.push(`${start - i}/${start - i + 1}`)
    return years
  }

  const openModal = () => {
    setForm({
      school_id:       currentSchoolId,
      class_id:        '',
      fee_category_id: '',
      academic_year:   settings?.academic_year || '',
      term:            settings?.current_term  || 'First',
      amount:          '',
      description:     '',
    })
    setModal(true)
  }

  const save = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      await feeService.createStructure(form)
      toast.success('Fee structure created successfully')
      setModal(false)
      load()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save structure')
    } finally {
      setSaving(false)
    }
  }

  const remove = async (id) => {
    const result = await Swal.fire({
      title: 'Delete Structure?', text: 'This action cannot be undone.', icon: 'warning',
      showCancelButton: true, confirmButtonColor: '#dc2626', cancelButtonColor: '#6b7280',
      confirmButtonText: 'Yes, delete',
    })
    if (!result.isConfirmed) return
    try {
      await feeService.deleteStructure(id)
      toast.success('Structure deleted')
      load()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Delete failed')
    }
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Fees</h1>
        <p className="text-gray-500 text-sm mt-1">Manage fee categories, structures, assignments and payments</p>
      </div>

      <FeesNav active="structures" />

      <div className="flex justify-end mb-4">
        <button onClick={openModal} className="btn-primary flex items-center gap-2">
          <MdAdd className="text-lg" /> Add Structure
        </button>
      </div>

      <div className="card p-0 overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center h-48">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-700"></div>
          </div>
        ) : (
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">#</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Category</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Class</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Term</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Year</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Amount</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {!structures.length ? (
                <tr><td colSpan="7" className="px-6 py-12 text-center text-gray-400">No fee structures yet.</td></tr>
              ) : structures.map((s, i) => (
                <tr key={s.id} className="hover:bg-gray-50">
                  <td className="px-6 py-3 text-sm text-gray-500">{i + 1}</td>
                  <td className="px-6 py-3 text-sm font-medium text-gray-800">{s.category_name || '-'}</td>
                  <td className="px-6 py-3 text-sm text-gray-600">{s.class_name} {s.class_arm || ''}</td>
                  <td className="px-6 py-3 text-sm text-gray-600">{s.term}</td>
                  <td className="px-6 py-3 text-sm text-gray-600">{s.academic_year}</td>
                  <td className="px-6 py-3 text-sm font-bold text-primary-700">₦{Number(s.amount).toLocaleString()}</td>
                  <td className="px-6 py-3">
                    <button onClick={() => remove(s.id)} className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg" title="Delete">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
                      </svg>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Modal */}
      {modal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-lg font-bold text-gray-800">Add Fee Structure</h2>
              <button onClick={() => setModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <MdClose className="text-xl text-gray-500" />
              </button>
            </div>
            <form onSubmit={save} className="p-6 space-y-4">
              <div>
                <label className="label">Category *</label>
                <select
                  value={form.fee_category_id}
                  onChange={e => setForm(prev => ({ ...prev, fee_category_id: e.target.value }))}
                  className="input" required
                >
                  <option value="">Select category</option>
                  {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
              <div>
                <label className="label">Class *</label>
                <select
                  value={form.class_id}
                  onChange={e => setForm(prev => ({ ...prev, class_id: e.target.value }))}
                  className="input" required
                >
                  <option value="">Select class</option>
                  {classes.map(c => <option key={c.id} value={c.id}>{c.name} {c.arm}</option>)}
                </select>
              </div>
              <div>
                <label className="label">Academic Year *</label>
                <select
                  value={form.academic_year}
                  onChange={e => setForm(prev => ({ ...prev, academic_year: e.target.value }))}
                  className="input" required
                >
                  <option value="">Select year</option>
                  {yearOptions().map(y => <option key={y} value={y}>{y}</option>)}
                </select>
              </div>
              <div>
                <label className="label">Term *</label>
                <select
                  value={form.term}
                  onChange={e => setForm(prev => ({ ...prev, term: e.target.value }))}
                  className="input" required
                >
                  <option value="First">First Term</option>
                  <option value="Second">Second Term</option>
                  <option value="Third">Third Term</option>
                </select>
              </div>
              <div>
                <label className="label">Amount (₦) *</label>
                <input
                  type="number" min="0"
                  value={form.amount}
                  onChange={e => setForm(prev => ({ ...prev, amount: e.target.value }))}
                  className="input" placeholder="e.g. 50000" required
                />
              </div>
              <div>
                <label className="label">Description</label>
                <input
                  value={form.description}
                  onChange={e => setForm(prev => ({ ...prev, description: e.target.value }))}
                  className="input"
                />
              </div>
              <div className="flex justify-end gap-3">
                <button type="button" onClick={() => setModal(false)} className="btn-secondary">Cancel</button>
                <button type="submit" disabled={saving} className="btn-primary disabled:opacity-50">
                  {saving ? 'Saving...' : 'Create Structure'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}