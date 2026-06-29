import { useState, useEffect, useMemo } from 'react'
import { useSchool } from '../../context/SchoolContext'
import feeService from '../../services/feeService'
import classService from '../../services/classService'
import studentService from '../../services/studentService'
import { MdPayment, MdClose, MdDelete, MdVisibility, MdSearch, MdHistory } from 'react-icons/md'
import { toast } from 'react-toastify'
import Swal from 'sweetalert2'
import FeesNav from './FeesNav.jsx'

export default function FeesPayments() {
  const { currentSchoolId }       = useSchool()
  const [assignments, setAssignments] = useState([])
  const [payments, setPayments]   = useState([])
  const [classes, setClasses]     = useState([])
  const [classId, setClassId]     = useState('')
  const [search, setSearch]       = useState('')
  const [loading, setLoading]     = useState(true)

  // Detail modal
  const [detailModal, setDetailModal] = useState(false)
  const [selectedStudent, setSelectedStudent] = useState(null)

  // Pay modal
  const [payModal, setPayModal]   = useState(false)
  const [selectedAssignment, setSelectedAssignment] = useState(null)
  const [payFile, setPayFile]     = useState(null)
  const [paying, setPaying]       = useState(false)
  const [payForm, setPayForm]     = useState({
    amount: '', method: 'cash', reference: '', paid_on: new Date().toISOString().slice(0, 10)
  })

  useEffect(() => {
    if (!currentSchoolId) return
    loadAll()
  }, [currentSchoolId])

  const loadAll = async () => {
    setLoading(true)
    try {
      const [aRes, pRes, cRes] = await Promise.all([
        feeService.getAssignments(currentSchoolId, ''),
        feeService.getPayments(currentSchoolId),
        classService.getAll(currentSchoolId),
      ])
      setAssignments(aRes.data.data)
      setPayments(pRes.data.data)
      setClasses(cRes.data.data)
    } catch {
      toast.error('Failed to load data')
    } finally {
      setLoading(false)
    }
  }

  // Group by student
  const studentRows = useMemo(() => {
    const map = new Map()

    assignments.forEach(a => {
      const key = a.student_id
      if (!map.has(key)) {
        map.set(key, {
          student_id:       a.student_id,
          first_name:       a.first_name,
          last_name:        a.last_name,
          admission_no:     a.admission_no,
          current_class_id: a.current_class_id,
          class_name:       a.class_name,
          class_arm:        a.class_arm,
          total_due:        0,
          total_paid:       0,
          assignments:      [],
          payments:         [],
        })
      }
      const row = map.get(key)
      row.total_due  += parseFloat(a.amount_due || 0)
      row.total_paid += parseFloat(a.amount_paid || 0)
      row.assignments.push(a)
    })

    // Attach payments to each student
    payments.forEach(p => {
      const studentRow = Array.from(map.values()).find(r =>
        r.assignments.some(a => a.id === p.invoice_id)
      )
      if (studentRow) studentRow.payments.push(p)
    })

    let rows = Array.from(map.values())

    if (classId) {
      rows = rows.filter(r => String(r.current_class_id) === String(classId))
    }
    if (search) {
      const q = search.toLowerCase()
      rows = rows.filter(r =>
        `${r.first_name} ${r.last_name}`.toLowerCase().includes(q) ||
        r.admission_no?.toLowerCase().includes(q)
      )
    }

    return rows.sort((a, b) =>
      `${a.first_name} ${a.last_name}`.localeCompare(`${b.first_name} ${b.last_name}`)
    )
  }, [assignments, payments, classId, search])

  const openDetail = (row) => {
    setSelectedStudent(row)
    setDetailModal(true)
  }

  const openPayModal = (assignment) => {
    if (assignment.status === 'paid') return toast.info('This fee is already fully paid')
    const balance = assignment.amount_due - assignment.amount_paid
    setSelectedAssignment(assignment)
    setPayForm({
      amount:    balance.toString(),
      method:    'cash',
      reference: '',
      paid_on:   new Date().toISOString().slice(0, 10),
    })
    setPayFile(null)
    setPayModal(true)
  }

  const recordPayment = async (e) => {
    e.preventDefault()
    if (!payForm.amount || Number(payForm.amount) <= 0) return toast.error('Enter a valid amount')
    const balance = selectedAssignment.amount_due - selectedAssignment.amount_paid
    if (Number(payForm.amount) > balance) {
      return toast.error(`Amount exceeds balance of ₦${Number(balance).toLocaleString()}`)
    }

    setPaying(true)
    try {
      const fd = new FormData()
      fd.append('invoice_id', selectedAssignment.id)
      fd.append('amount',     payForm.amount)
      fd.append('method',     payForm.method)
      fd.append('reference',  payForm.reference || '')
      fd.append('paid_on',    payForm.paid_on)
      if (payFile) fd.append('payment_proof', payFile)

      await feeService.createPayment(fd)
      toast.success('Payment recorded successfully')
      setPayModal(false)

      // Reload all data
      const [aRes, pRes] = await Promise.all([
        feeService.getAssignments(currentSchoolId, ''),
        feeService.getPayments(currentSchoolId),
      ])
      setAssignments(aRes.data.data)
      setPayments(pRes.data.data)

      // Refresh detail modal
      if (selectedStudent) {
        const updated = aRes.data.data.filter(a => a.student_id === selectedStudent.student_id)
        const updatedPays = pRes.data.data.filter(p =>
          updated.some(a => a.id === p.invoice_id)
        )
        setSelectedStudent(prev => ({
          ...prev,
          assignments: updated,
          payments:    updatedPays,
          total_due:   updated.reduce((s, a) => s + parseFloat(a.amount_due || 0), 0),
          total_paid:  updated.reduce((s, a) => s + parseFloat(a.amount_paid || 0), 0),
        }))
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Payment failed')
    } finally {
      setPaying(false)
    }
  }

  const removePayment = async (id) => {
    const result = await Swal.fire({
      title: 'Delete Payment?', text: 'This will update the invoice balance.', icon: 'warning',
      showCancelButton: true, confirmButtonColor: '#dc2626', cancelButtonColor: '#6b7280',
      confirmButtonText: 'Yes, delete',
    })
    if (!result.isConfirmed) return
    try {
      await feeService.deletePayment(id)
      toast.success('Payment deleted')

      const [aRes, pRes] = await Promise.all([
        feeService.getAssignments(currentSchoolId, ''),
        feeService.getPayments(currentSchoolId),
      ])
      setAssignments(aRes.data.data)
      setPayments(pRes.data.data)

      if (selectedStudent) {
        const updated = aRes.data.data.filter(a => a.student_id === selectedStudent.student_id)
        const updatedPays = pRes.data.data.filter(p =>
          updated.some(a => a.id === p.invoice_id)
        )
        setSelectedStudent(prev => ({
          ...prev,
          assignments: updated,
          payments:    updatedPays,
          total_due:   updated.reduce((s, a) => s + parseFloat(a.amount_due || 0), 0),
          total_paid:  updated.reduce((s, a) => s + parseFloat(a.amount_paid || 0), 0),
        }))
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Delete failed')
    }
  }

  const statusBadge = (s) => {
    const map = {
      paid:    'bg-green-100 text-green-700',
      partial: 'bg-amber-100 text-amber-700',
      unpaid:  'bg-red-100 text-red-700',
    }
    return map[s] || 'bg-gray-100 text-gray-700'
  }

  const summary = useMemo(() => ({
    students: studentRows.length,
    due:      studentRows.reduce((s, r) => s + r.total_due,  0),
    paid:     studentRows.reduce((s, r) => s + r.total_paid, 0),
  }), [studentRows])

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Fees</h1>
        <p className="text-gray-500 text-sm mt-1">Manage fee categories, structures, assignments and payments</p>
      </div>

      <FeesNav active="payments" />

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="card">
          <p className="text-xs text-gray-500 uppercase font-medium mb-1">Students</p>
          <p className="text-2xl font-bold text-gray-800">{summary.students}</p>
        </div>
        <div className="card">
          <p className="text-xs text-gray-500 uppercase font-medium mb-1">Total Due</p>
          <p className="text-2xl font-bold text-gray-800">₦{Number(summary.due).toLocaleString()}</p>
        </div>
        <div className="card">
          <p className="text-xs text-gray-500 uppercase font-medium mb-1">Total Collected</p>
          <p className="text-2xl font-bold text-green-600">₦{Number(summary.paid).toLocaleString()}</p>
        </div>
        <div className="card">
          <p className="text-xs text-gray-500 uppercase font-medium mb-1">Outstanding</p>
          <p className="text-2xl font-bold text-red-600">₦{Number(summary.due - summary.paid).toLocaleString()}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="card mb-6">
        <div className="flex flex-wrap items-end gap-4">
          <div className="flex-1 min-w-[200px]">
            <label className="label">Search Student</label>
            <div className="relative">
              <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="input pl-10"
                placeholder="Name or admission number..."
              />
            </div>
          </div>
          <div>
            <label className="label">Filter by Class</label>
            <select value={classId} onChange={e => setClassId(e.target.value)} className="input w-auto">
              <option value="">All Classes</option>
              {classes.map(c => <option key={c.id} value={c.id}>{c.name} {c.arm}</option>)}
            </select>
          </div>
          <button onClick={loadAll} className="btn-secondary">Refresh</button>
        </div>
      </div>

      {/* Student list */}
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
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Student</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Class</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Total Due</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Total Paid</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Balance</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Payments</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {!studentRows.length ? (
                <tr><td colSpan="8" className="px-6 py-12 text-center text-gray-400">No students with fee assignments yet</td></tr>
              ) : studentRows.map((r, i) => {
                const balance = r.total_due - r.total_paid
                return (
                  <tr key={r.student_id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-500">{i + 1}</td>
                    <td className="px-6 py-4">
                      <p className="text-sm font-semibold text-gray-800">{r.first_name} {r.last_name}</p>
                      <p className="text-xs text-primary-700">{r.admission_no}</p>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{r.class_name} {r.class_arm || ''}</td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-800">₦{Number(r.total_due).toLocaleString()}</td>
                    <td className="px-6 py-4 text-sm font-medium text-green-600">₦{Number(r.total_paid).toLocaleString()}</td>
                    <td className={`px-6 py-4 text-sm font-bold ${balance <= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      ₦{Number(balance).toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {r.payments.length} payment{r.payments.length !== 1 ? 's' : ''}
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => openDetail(r)}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-primary-50 text-primary-700 hover:bg-primary-100 rounded-lg text-xs font-semibold transition-colors"
                      >
                        <MdVisibility size={16} /> View & Pay
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        )}
      </div>

      {/* ── Student Detail Modal ── */}
      {detailModal && selectedStudent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div>
                <h2 className="text-lg font-bold text-gray-800">{selectedStudent.first_name} {selectedStudent.last_name}</h2>
                <p className="text-xs text-gray-500 mt-0.5">
                  {selectedStudent.admission_no} · {selectedStudent.class_name} {selectedStudent.class_arm || ''}
                </p>
              </div>
              <button onClick={() => setDetailModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <MdClose className="text-xl text-gray-500" />
              </button>
            </div>

            {/* Summary */}
            <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <p className="text-xs text-gray-500 uppercase font-medium">Total Due</p>
                  <p className="text-base font-bold text-gray-800">₦{Number(selectedStudent.total_due).toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase font-medium">Total Paid</p>
                  <p className="text-base font-bold text-green-600">₦{Number(selectedStudent.total_paid).toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase font-medium">Balance</p>
                  <p className="text-base font-bold text-red-600">
                    ₦{Number(selectedStudent.total_due - selectedStudent.total_paid).toLocaleString()}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">

              {/* Outstanding Fees */}
              <div>
                <h3 className="text-sm font-semibold text-gray-700 mb-3">Fee Assignments</h3>
                <div className="space-y-3">
                  {selectedStudent.assignments.map(a => {
                    const balance = a.amount_due - a.amount_paid
                    return (
                      <div key={a.id} className="border border-gray-200 rounded-xl p-4">
                        <div className="flex items-start justify-between gap-4 flex-wrap">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <h4 className="text-sm font-semibold text-gray-800">{a.category_name || 'Fee'}</h4>
                              <span className={`text-xs px-2 py-0.5 rounded-full font-medium capitalize ${statusBadge(a.status)}`}>
                                {a.status}
                              </span>
                            </div>
                            <p className="text-xs text-gray-500">{a.term} Term · {a.academic_year}</p>
                          </div>
                          <div className="grid grid-cols-3 gap-3 text-xs">
                            <div>
                              <p className="text-gray-400 uppercase font-medium">Due</p>
                              <p className="font-bold text-gray-800">₦{Number(a.amount_due).toLocaleString()}</p>
                            </div>
                            <div>
                              <p className="text-gray-400 uppercase font-medium">Paid</p>
                              <p className="font-bold text-green-600">₦{Number(a.amount_paid).toLocaleString()}</p>
                            </div>
                            <div>
                              <p className="text-gray-400 uppercase font-medium">Balance</p>
                              <p className="font-bold text-red-600">₦{Number(balance).toLocaleString()}</p>
                            </div>
                          </div>
                        </div>
                        {a.status !== 'paid' && (
                          <div className="mt-3 pt-3 border-t border-gray-100">
                            <button
                              onClick={() => openPayModal(a)}
                              className="flex items-center gap-1.5 px-3 py-1.5 bg-green-50 text-green-700 hover:bg-green-100 rounded-lg text-xs font-semibold transition-colors"
                            >
                              <MdPayment size={14} /> Record Payment
                            </button>
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Payment History */}
              {selectedStudent.payments.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                    <MdHistory size={16} /> Payment History ({selectedStudent.payments.length})
                  </h3>
                  <div className="border border-gray-200 rounded-xl overflow-hidden">
                    <table className="w-full">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="text-left px-4 py-2 text-xs font-semibold text-gray-500 uppercase">Receipt</th>
                          <th className="text-left px-4 py-2 text-xs font-semibold text-gray-500 uppercase">Date</th>
                          <th className="text-left px-4 py-2 text-xs font-semibold text-gray-500 uppercase">Category</th>
                          <th className="text-left px-4 py-2 text-xs font-semibold text-gray-500 uppercase">Method</th>
                          <th className="text-left px-4 py-2 text-xs font-semibold text-gray-500 uppercase">Reference</th>
                          <th className="text-left px-4 py-2 text-xs font-semibold text-gray-500 uppercase">Amount</th>
                          <th className="text-left px-4 py-2 text-xs font-semibold text-gray-500 uppercase">Proof</th>
                          <th className="text-left px-4 py-2 text-xs font-semibold text-gray-500 uppercase"></th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {selectedStudent.payments.map(p => (
                          <tr key={p.id} className="hover:bg-gray-50">
                            <td className="px-4 py-2 text-xs font-medium text-primary-700">{p.receipt_no}</td>
                            <td className="px-4 py-2 text-xs text-gray-600">{new Date(p.paid_on).toLocaleDateString('en-GB')}</td>
                            <td className="px-4 py-2 text-xs text-gray-600">{p.category_name || '-'}</td>
                            <td className="px-4 py-2 text-xs text-gray-600 capitalize">{p.method}</td>
                            <td className="px-4 py-2 text-xs text-gray-600">{p.reference || '-'}</td>
                            <td className="px-4 py-2 text-xs font-bold text-green-600">₦{Number(p.amount).toLocaleString()}</td>
                            <td className="px-4 py-2">
                              {p.payment_proof ? (
                                <a href={`http://localhost:4000${p.payment_proof}`} target="_blank" rel="noreferrer" className="text-primary-700 text-xs underline">View</a>
                              ) : '-'}
                            </td>
                            <td className="px-4 py-2">
                              <button onClick={() => removePayment(p.id)} className="p-1 text-red-600 hover:bg-red-50 rounded" title="Delete">
                                <MdDelete size={16} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── Record Payment Modal ── */}
      {payModal && selectedAssignment && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-[60] p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div>
                <h2 className="text-lg font-bold text-gray-800">Record Payment</h2>
                <p className="text-xs text-gray-500 mt-0.5">
                  {selectedAssignment.first_name} {selectedAssignment.last_name} — {selectedAssignment.category_name}
                </p>
              </div>
              <button onClick={() => setPayModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <MdClose className="text-xl text-gray-500" />
              </button>
            </div>

            <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <p className="text-xs text-gray-500 uppercase font-medium">Due</p>
                  <p className="text-sm font-bold text-gray-800">₦{Number(selectedAssignment.amount_due).toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase font-medium">Paid</p>
                  <p className="text-sm font-bold text-green-600">₦{Number(selectedAssignment.amount_paid).toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase font-medium">Balance</p>
                  <p className="text-sm font-bold text-red-600">
                    ₦{Number(selectedAssignment.amount_due - selectedAssignment.amount_paid).toLocaleString()}
                  </p>
                </div>
              </div>
            </div>

            <form onSubmit={recordPayment} className="p-6 space-y-4">
              <div>
                <label className="label">Amount Paid (₦) *</label>
                <input
                  type="number" step="0.01"
                  value={payForm.amount}
                  onChange={e => setPayForm(prev => ({ ...prev, amount: e.target.value }))}
                  className="input" required
                />
              </div>

              <div>
                <label className="label">Payment Method *</label>
                <select
                  value={payForm.method}
                  onChange={e => setPayForm(prev => ({ ...prev, method: e.target.value }))}
                  className="input"
                >
                  <option value="cash">Cash</option>
                  <option value="bank_transfer">Bank Transfer</option>
                  <option value="pos">POS</option>
                  <option value="cheque">Cheque</option>
                  <option value="online">Online</option>
                </select>
              </div>

              <div>
                <label className="label">Reference / Receipt No</label>
                <input
                  type="text"
                  value={payForm.reference}
                  onChange={e => setPayForm(prev => ({ ...prev, reference: e.target.value }))}
                  className="input"
                  placeholder="Optional"
                />
              </div>

              <div>
                <label className="label">Payment Date *</label>
                <input
                  type="date"
                  value={payForm.paid_on}
                  onChange={e => setPayForm(prev => ({ ...prev, paid_on: e.target.value }))}
                  className="input" required
                />
              </div>

              <div>
                <label className="label">Payment Proof (optional)</label>
                <input
                  type="file"
                  accept="image/*,application/pdf"
                  onChange={e => setPayFile(e.target.files[0])}
                  className="input"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={() => setPayModal(false)} className="btn-secondary">Cancel</button>
                <button type="submit" disabled={paying} className="btn-primary disabled:opacity-50">
                  {paying ? 'Recording...' : 'Record Payment'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}