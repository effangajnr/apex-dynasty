import { useState, useEffect, useMemo } from 'react'
import { useSchool } from '../../context/SchoolContext.jsx'
import feeService from '../../services/feeService.js'
import classService from '../../services/classService.js'
import studentService from '../../services/studentService.js'
import { MdAdd, MdDelete, MdSearch } from 'react-icons/md'
import { toast } from 'react-toastify'
import Swal from 'sweetalert2'
import FeesNav from './FeesNav.jsx'

export default function FeesAssignments() {
  const { currentSchoolId }           = useSchool()
  const [assignments, setAssignments] = useState([])
  const [structures, setStructures]   = useState([])
  const [classes, setClasses]         = useState([])
  const [allStudents, setAllStudents] = useState([])
  const [classId, setClassId]         = useState('')
  const [search, setSearch]           = useState('')
  const [loading, setLoading]         = useState(true)

  useEffect(() => {
    if (!currentSchoolId) return
    load()
    loadStructures()
    loadClasses()
    loadAllStudents()
  }, [currentSchoolId])

  const load = async () => {
    setLoading(true)
    try {
      const res = await feeService.getAssignments(currentSchoolId, '')
      setAssignments(res.data.data)
    } catch {
      toast.error('Failed to load assignments')
    } finally {
      setLoading(false)
    }
  }

  const loadStructures = async () => {
    try { const res = await feeService.getStructures(currentSchoolId); setStructures(res.data.data) } catch { }
  }
  const loadClasses = async () => {
    try { const res = await classService.getAll(currentSchoolId); setClasses(res.data.data) } catch { }
  }
  const loadAllStudents = async () => {
    try { const res = await studentService.getAll(currentSchoolId); setAllStudents(res.data.data) } catch { }
  }

  // Filter
  const filtered = useMemo(() => {
    let rows = [...assignments]
    if (classId) rows = rows.filter(a => String(a.current_class_id) === String(classId))
    if (search) {
      const q = search.toLowerCase()
      rows = rows.filter(a =>
        `${a.first_name} ${a.last_name}`.toLowerCase().includes(q) ||
        a.admission_no?.toLowerCase().includes(q)
      )
    }
    return rows
  }, [assignments, classId, search])

  const assignToClass = async () => {
    if (!classId) return toast.error('Select a class first')
    const studentsInClass = allStudents.filter(s => String(s.current_class_id) === String(classId))
    if (!studentsInClass.length) return toast.error('No students in selected class')

    const result = await Swal.fire({
      title: 'Assign Fee to Class',
      html: `
        <p style="margin-bottom:12px;color:#6b7280;font-size:14px">
          Assigns the selected fee to all ${studentsInClass.length} students in this class.
        </p>
        <select id="swal-structure" class="swal2-input" style="width:90%">
          <option value="">Select fee structure</option>
          ${structures.map(s =>
            `<option value="${s.id}">
              ${s.category_name || 'No Category'} — ${s.class_name} ${s.class_arm || ''} —
              ₦${Number(s.amount).toLocaleString()} (${s.term} Term ${s.academic_year})
            </option>`
          ).join('')}
        </select>
      `,
      showCancelButton:   true,
      confirmButtonColor: '#1e3a5f',
      cancelButtonColor:  '#6b7280',
      confirmButtonText:  'Assign',
      preConfirm: () => {
        const val = document.getElementById('swal-structure').value
        if (!val) { Swal.showValidationMessage('Please select a fee structure'); return false }
        return val
      }
    })

    if (!result.isConfirmed) return

    try {
      const records = studentsInClass.map(s => ({
        school_id:        currentSchoolId,
        student_id:       s.id,
        fee_structure_id: result.value,
      }))
      await feeService.createAssignment({ records })
      toast.success(`Fee assigned to ${studentsInClass.length} students successfully`)
      load()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Assignment failed')
    }
  }

  const remove = async (id) => {
    const result = await Swal.fire({
      title: 'Delete Assignment?', text: 'This action cannot be undone.', icon: 'warning',
      showCancelButton: true, confirmButtonColor: '#dc2626', cancelButtonColor: '#6b7280',
      confirmButtonText: 'Yes, delete',
    })
    if (!result.isConfirmed) return
    try {
      await feeService.deleteAssignment(id)
      toast.success('Assignment deleted')
      load()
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

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Fees</h1>
        <p className="text-gray-500 text-sm mt-1">Manage fee categories, structures, assignments and payments</p>
      </div>

      <FeesNav active="assignments" />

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
          <div className="flex gap-2">
            <button onClick={load} className="btn-secondary">Refresh</button>
            <button onClick={assignToClass} className="btn-primary flex items-center gap-2">
              <MdAdd className="text-lg" /> Assign Fee
            </button>
          </div>
        </div>
        <p className="text-xs text-gray-500 mt-3">
          Tip: Select a class first, then click "Assign Fee" to assign a fee structure to all students in that class.
        </p>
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
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Student</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Class</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Category</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Term/Year</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Amount Due</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Status</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {!filtered.length ? (
                <tr><td colSpan="8" className="px-6 py-12 text-center text-gray-400">No assignments found. Assign a fee to a class to get started.</td></tr>
              ) : filtered.map((a, i) => (
                <tr key={a.id} className="hover:bg-gray-50">
                  <td className="px-6 py-3 text-sm text-gray-500">{i + 1}</td>
                  <td className="px-6 py-3">
                    <p className="text-sm font-medium text-gray-800">{a.first_name} {a.last_name}</p>
                    <p className="text-xs text-primary-700">{a.admission_no}</p>
                  </td>
                  <td className="px-6 py-3 text-sm text-gray-600">{a.class_name} {a.class_arm || ''}</td>
                  <td className="px-6 py-3 text-sm text-gray-600">{a.category_name || '-'}</td>
                  <td className="px-6 py-3 text-sm text-gray-600">{a.term} · {a.academic_year}</td>
                  <td className="px-6 py-3 text-sm font-medium text-gray-800">₦{Number(a.amount_due).toLocaleString()}</td>
                  <td className="px-6 py-3">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium capitalize ${statusBadge(a.status)}`}>
                      {a.status}
                    </span>
                  </td>
                  <td className="px-6 py-3">
                    <button onClick={() => remove(a.id)} className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg" title="Delete">
                      <MdDelete size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}