import { useState, useEffect } from 'react'
import { useSchool } from '../../context/SchoolContext'
import { useAuth } from '../../context/AuthContext'
import salaryService from '../../services/salaryService'
import staffService from '../../services/staffService'
import { MdAdd, MdClose, MdVisibility } from 'react-icons/md'
import { toast } from 'react-toastify'
import Swal from 'sweetalert2'

export default function SalaryPage() {
  const { currentSchoolId }       = useSchool()
  const { user }                  = useAuth()
  const [vouchers, setVouchers]   = useState([])
  const [staff, setStaff]         = useState([])
  const [status, setStatus]       = useState('')
  const [loading, setLoading]     = useState(true)
  const [modal, setModal]         = useState(false)
  const [viewModal, setViewModal] = useState(false)
  const [selected, setSelected]   = useState(null)
  const [saving, setSaving]       = useState(false)

  const canCreate  = ['super_admin', 'admin'].includes(user?.role)
  const canApprove = ['super_admin', 'admin', 'principal'].includes(user?.role)
  const canPay     = ['super_admin', 'admin'].includes(user?.role)
  const canDelete  = ['super_admin', 'admin'].includes(user?.role)

  const [form, setForm] = useState({
    school_id:      currentSchoolId,
    staff_id:       '',
    month:          '',
    year:           new Date().getFullYear(),
    basic_salary:   '',
    allowances:     0,
    deductions:     0,
    payment_method: 'transfer',
    note:           '',
  })

  const months = ['January','February','March','April','May','June','July','August','September','October','November','December']

  useEffect(() => {
    if (!currentSchoolId) return
    load()
    loadStaff()
  }, [currentSchoolId])

  useEffect(() => { load() }, [status])

  const load = async () => {
    setLoading(true)
    try {
      const res = await salaryService.getAll(currentSchoolId, status)
      setVouchers(res.data.data)
    } catch {
      toast.error('Failed to load salary vouchers')
    } finally {
      setLoading(false)
    }
  }

  const loadStaff = async () => {
    try {
      const res = await staffService.getAll(currentSchoolId)
      setStaff(res.data.data)
    } catch { }
  }

  const openModal = () => {
    setForm({
      school_id:      currentSchoolId,
      staff_id:       '',
      month:          months[new Date().getMonth()],
      year:           new Date().getFullYear(),
      basic_salary:   '',
      allowances:     0,
      deductions:     0,
      payment_method: 'transfer',
      note:           '',
    })
    setModal(true)
  }

  const save = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      await salaryService.create(form)
      toast.success('Salary voucher created successfully')
      setModal(false)
      load()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create voucher')
    } finally {
      setSaving(false)
    }
  }

  const handleApprove = async (id) => {
    const result = await Swal.fire({
      title: 'Approve Voucher?', text: 'This will approve the salary voucher for payment.', icon: 'question',
      showCancelButton: true, confirmButtonColor: '#16a34a', cancelButtonColor: '#6b7280',
      confirmButtonText: 'Yes, approve',
    })
    if (!result.isConfirmed) return
    try {
      await salaryService.approve(id)
      toast.success('Voucher approved successfully')
      load()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Approval failed')
    }
  }

  const handlePay = async (id) => {
    const result = await Swal.fire({
      title: 'Mark as Paid?', text: 'This will mark the salary as paid.', icon: 'question',
      showCancelButton: true, confirmButtonColor: '#1e3a5f', cancelButtonColor: '#6b7280',
      confirmButtonText: 'Yes, mark as paid',
    })
    if (!result.isConfirmed) return
    try {
      await salaryService.pay(id)
      toast.success('Salary marked as paid')
      load()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to mark as paid')
    }
  }

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: 'Delete Voucher?', text: 'Only pending vouchers can be deleted.', icon: 'warning',
      showCancelButton: true, confirmButtonColor: '#dc2626', cancelButtonColor: '#6b7280',
      confirmButtonText: 'Yes, delete',
    })
    if (!result.isConfirmed) return
    try {
      await salaryService.delete(id)
      toast.success('Voucher deleted')
      load()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Delete failed')
    }
  }

  const statusBadge = (s) => {
    const map = { pending: 'badge-warning', approved: 'badge-info', paid: 'badge-success' }
    return map[s] || 'badge-info'
  }

  const formNet = (parseFloat(form.basic_salary) || 0) + (parseFloat(form.allowances) || 0) - (parseFloat(form.deductions) || 0)

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Salary</h1>
          <p className="text-gray-500 text-sm mt-1">Manage staff salary vouchers</p>
        </div>
        {canCreate && (
          <button onClick={openModal} className="btn-primary flex items-center gap-2">
            <MdAdd className="text-lg" /> New Voucher
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="card mb-6">
        <div className="flex flex-wrap items-center gap-4">
          <div>
            <label className="label">Filter by Status</label>
            <select value={status} onChange={e => setStatus(e.target.value)} className="input w-auto">
              <option value="">All</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="paid">Paid</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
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
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Voucher No</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Staff</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Month/Year</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Basic</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Allowances</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Deductions</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Net</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Status</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {!vouchers.length ? (
                <tr><td colSpan="10" className="px-6 py-12 text-center text-gray-400">No salary vouchers found</td></tr>
              ) : vouchers.map((v, i) => (
                <tr key={v.id} className="hover:bg-gray-50">
                  <td className="px-6 py-3 text-sm text-gray-500">{i + 1}</td>
                  <td className="px-6 py-3 text-sm font-medium text-primary-700">{v.voucher_no}</td>
                  <td className="px-6 py-3">
                    <p className="text-sm font-medium text-gray-800">{v.first_name} {v.last_name}</p>
                    <p className="text-xs text-gray-500">{v.staff_no}</p>
                  </td>
                  <td className="px-6 py-3 text-sm text-gray-600">{v.month} {v.year}</td>
                  <td className="px-6 py-3 text-sm text-gray-800">₦{Number(v.basic_salary).toLocaleString()}</td>
                  <td className="px-6 py-3 text-sm text-green-600">₦{Number(v.allowances).toLocaleString()}</td>
                  <td className="px-6 py-3 text-sm text-red-600">₦{Number(v.deductions).toLocaleString()}</td>
                  <td className="px-6 py-3 text-sm font-bold text-primary-700">₦{Number(v.net_salary).toLocaleString()}</td>
                  <td className="px-6 py-3">
                    <span className={`${statusBadge(v.status)} capitalize`}>{v.status}</span>
                  </td>
                  <td className="px-6 py-3">
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => { setSelected(v); setViewModal(true) }}
                        className="p-1.5 text-green-600 hover:bg-green-50 rounded-lg"
                        title="View"
                      >
                        <MdVisibility className="text-lg" />
                      </button>
                      {canApprove && v.status === 'pending' && (
                        <button
                          onClick={() => handleApprove(v.id)}
                          className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg text-xs font-medium"
                          title="Approve"
                        >
                          ✓
                        </button>
                      )}
                      {canPay && v.status === 'approved' && (
                        <button
                          onClick={() => handlePay(v.id)}
                          className="p-1.5 text-primary-700 hover:bg-primary-50 rounded-lg text-xs font-medium"
                          title="Mark as Paid"
                        >
                          ₦
                        </button>
                      )}
                      {canDelete && v.status === 'pending' && (
                        <button
                          onClick={() => handleDelete(v.id)}
                          className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg"
                          title="Delete"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
                          </svg>
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Create Voucher Modal */}
      {modal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-lg font-bold text-gray-800">New Salary Voucher</h2>
              <button onClick={() => setModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <MdClose className="text-xl text-gray-500" />
              </button>
            </div>
            <form onSubmit={save} className="p-6 space-y-4">
              <div>
                <label className="label">Staff Member *</label>
                <select
                  value={form.staff_id}
                  onChange={e => setForm(prev => ({ ...prev, staff_id: e.target.value }))}
                  className="input" required
                >
                  <option value="">Select staff</option>
                  {staff.map(s => (
                    <option key={s.id} value={s.id}>{s.first_name} {s.last_name} ({s.staff_no})</option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">Month *</label>
                  <select
                    value={form.month}
                    onChange={e => setForm(prev => ({ ...prev, month: e.target.value }))}
                    className="input" required
                  >
                    <option value="">Select month</option>
                    {months.map(m => <option key={m} value={m}>{m}</option>)}
                  </select>
                </div>
                <div>
                  <label className="label">Year *</label>
                  <input
                    type="number"
                    value={form.year}
                    onChange={e => setForm(prev => ({ ...prev, year: e.target.value }))}
                    className="input" required
                  />
                </div>
              </div>
              <div>
                <label className="label">Basic Salary (₦) *</label>
                <input
                  type="number" min="0"
                  value={form.basic_salary}
                  onChange={e => setForm(prev => ({ ...prev, basic_salary: e.target.value }))}
                  className="input" placeholder="e.g. 150000" required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">Allowances (₦)</label>
                  <input
                    type="number" min="0"
                    value={form.allowances}
                    onChange={e => setForm(prev => ({ ...prev, allowances: e.target.value }))}
                    className="input" placeholder="0"
                  />
                </div>
                <div>
                  <label className="label">Deductions (₦)</label>
                  <input
                    type="number" min="0"
                    value={form.deductions}
                    onChange={e => setForm(prev => ({ ...prev, deductions: e.target.value }))}
                    className="input" placeholder="0"
                  />
                </div>
              </div>
              <div className="bg-primary-50 rounded-lg p-4 text-center">
                <p className="text-sm text-gray-500">Net Salary</p>
                <p className="text-2xl font-bold text-primary-700">₦{formNet.toLocaleString()}</p>
              </div>
              <div>
                <label className="label">Payment Method</label>
                <select
                  value={form.payment_method}
                  onChange={e => setForm(prev => ({ ...prev, payment_method: e.target.value }))}
                  className="input"
                >
                  <option value="transfer">Bank Transfer</option>
                  <option value="cash">Cash</option>
                  <option value="cheque">Cheque</option>
                </select>
              </div>
              <div>
                <label className="label">Note</label>
                <textarea
                  value={form.note}
                  onChange={e => setForm(prev => ({ ...prev, note: e.target.value }))}
                  className="input" rows={2}
                />
              </div>
              <div className="flex justify-end gap-3">
                <button type="button" onClick={() => setModal(false)} className="btn-secondary">Cancel</button>
                <button type="submit" disabled={saving} className="btn-primary disabled:opacity-50">
                  {saving ? 'Creating...' : 'Create Voucher'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Voucher Modal */}
      {viewModal && selected && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div>
                <h2 className="text-lg font-bold text-gray-800">Salary Voucher</h2>
                <p className="text-sm text-primary-700 font-medium">{selected.voucher_no}</p>
              </div>
              <button onClick={() => setViewModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <MdClose className="text-xl text-gray-500" />
              </button>
            </div>
            <div className="p-6 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Staff</span>
                <span className="font-medium text-gray-800">{selected.first_name} {selected.last_name}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Staff No</span>
                <span className="font-medium text-gray-800">{selected.staff_no}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Department</span>
                <span className="font-medium text-gray-800">{selected.department || '-'}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Period</span>
                <span className="font-medium text-gray-800">{selected.month} {selected.year}</span>
              </div>
              <div className="border-t border-gray-100 pt-3 mt-3 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Basic Salary</span>
                  <span className="font-medium text-gray-800">₦{Number(selected.basic_salary).toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Allowances</span>
                  <span className="font-medium text-green-600">+ ₦{Number(selected.allowances).toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Deductions</span>
                  <span className="font-medium text-red-600">- ₦{Number(selected.deductions).toLocaleString()}</span>
                </div>
              </div>
              <div className="bg-primary-50 rounded-lg p-3 flex justify-between items-center">
                <span className="font-semibold text-primary-800">Net Salary</span>
                <span className="text-xl font-bold text-primary-700">₦{Number(selected.net_salary).toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Payment Method</span>
                <span className="font-medium text-gray-800 capitalize">{selected.payment_method || '-'}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Status</span>
                <span className={`${statusBadge(selected.status)} capitalize`}>{selected.status}</span>
              </div>
              {selected.approved_by_name && (
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Approved By</span>
                  <span className="font-medium text-gray-800">{selected.approved_by_name}</span>
                </div>
              )}
              {selected.note && (
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Note</span>
                  <span className="font-medium text-gray-800">{selected.note}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}