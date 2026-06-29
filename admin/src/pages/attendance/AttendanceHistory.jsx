import { useState, useEffect } from 'react'
import { useSchool } from '../../context/SchoolContext'
import attendanceService from '../../services/attendanceService'
import studentService from '../../services/studentService'
import staffService from '../../services/staffService'
import { toast } from 'react-toastify'
import AttendanceNav from './AttendanceNav.jsx'

export default function AttendanceHistory() {
  const { currentSchoolId }   = useSchool()
  const [type, setType]       = useState('student')
  const [allStudents, setAllStudents] = useState([])
  const [allStaff, setAllStaff]       = useState([])
  const [selectedId, setSelectedId]   = useState('')
  const [from, setFrom]               = useState(() => {
    const d = new Date(); d.setMonth(d.getMonth() - 1); return d.toISOString().split('T')[0]
  })
  const [to, setTo]           = useState(new Date().toISOString().split('T')[0])
  const [records, setRecords] = useState([])
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState(false)

  useEffect(() => {
    if (!currentSchoolId) return
    loadStudents()
    loadStaff()
  }, [currentSchoolId])

  const loadStudents = async () => {
    try {
      const res = await studentService.getAll(currentSchoolId)
      setAllStudents(res.data.data)
    } catch { }
  }

  const loadStaff = async () => {
    try {
      const res = await staffService.getAll(currentSchoolId)
      setAllStaff(res.data.data)
    } catch { }
  }

  const search = async () => {
    if (!selectedId) return toast.error(`Select a ${type}`)
    setLoading(true)
    setSearched(true)
    try {
      if (type === 'student') {
        const res = await attendanceService.getStudentByStudent(selectedId, from, to)
        setRecords(res.data.data)
      } else {
        const res = await attendanceService.getStaffByStaff(selectedId, from, to)
        setRecords(res.data.data)
      }
    } catch { toast.error('Failed to load history') }
    finally { setLoading(false) }
  }

  const statusBadge = (status) => {
    const map = { present: 'badge-success', absent: 'badge-danger', late: 'badge-warning', excused: 'badge-info' }
    return map[status] || 'badge-info'
  }

  const summary = {
    present: records.filter(r => r.status === 'present').length,
    absent:  records.filter(r => r.status === 'absent').length,
    late:    records.filter(r => r.status === 'late').length,
    excused: records.filter(r => r.status === 'excused').length,
  }

  const rate = records.length ? Math.round((summary.present / records.length) * 100) : 0

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Attendance</h1>
        <p className="text-gray-500 text-sm mt-1">Mark and view attendance records</p>
      </div>

      <AttendanceNav />

      <div className="card mb-6">
        <div className="flex flex-wrap items-center gap-4">
          <div>
            <label className="label">Type</label>
            <select value={type} onChange={e => { setType(e.target.value); setSelectedId(''); setRecords([]) }} className="input w-auto">
              <option value="student">Student</option>
              <option value="staff">Staff</option>
            </select>
          </div>
          <div>
            <label className="label">{type === 'student' ? 'Select Student' : 'Select Staff'}</label>
            <select value={selectedId} onChange={e => setSelectedId(e.target.value)} className="input w-auto">
              <option value="">Select {type}</option>
              {type === 'student'
                ? allStudents.map(s => <option key={s.id} value={s.id}>{s.first_name} {s.last_name} ({s.admission_no})</option>)
                : allStaff.map(s => <option key={s.id} value={s.id}>{s.first_name} {s.last_name} ({s.staff_no})</option>)
              }
            </select>
          </div>
          <div>
            <label className="label">From</label>
            <input type="date" value={from} onChange={e => setFrom(e.target.value)} className="input w-auto" />
          </div>
          <div>
            <label className="label">To</label>
            <input type="date" value={to} onChange={e => setTo(e.target.value)} className="input w-auto" />
          </div>
          <div className="flex items-end mt-4">
            <button onClick={search} className="btn-primary">Search</button>
          </div>
        </div>
      </div>

      {records.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
          <div className="card text-center"><p className="text-2xl font-bold text-gray-800">{records.length}</p><p className="text-xs text-gray-500 mt-1">Total Days</p></div>
          <div className="card text-center"><p className="text-2xl font-bold text-green-600">{summary.present}</p><p className="text-xs text-gray-500 mt-1">Present</p></div>
          <div className="card text-center"><p className="text-2xl font-bold text-red-600">{summary.absent}</p><p className="text-xs text-gray-500 mt-1">Absent</p></div>
          <div className="card text-center"><p className="text-2xl font-bold text-yellow-600">{summary.late}</p><p className="text-xs text-gray-500 mt-1">Late</p></div>
          <div className="card text-center"><p className="text-2xl font-bold text-primary-700">{rate}%</p><p className="text-xs text-gray-500 mt-1">Rate</p></div>
        </div>
      )}

      <div className="card p-0 overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center h-48">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-700"></div>
          </div>
        ) : !searched ? (
          <div className="flex items-center justify-center h-48 text-gray-400">Select a person and click Search</div>
        ) : !records.length ? (
          <div className="flex items-center justify-center h-48 text-gray-400">No records found for this period</div>
        ) : (
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">#</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Date</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Status</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Note</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {records.map((r, i) => (
                <tr key={r.id} className="hover:bg-gray-50">
                  <td className="px-6 py-3 text-sm text-gray-500">{i + 1}</td>
                  <td className="px-6 py-3 text-sm text-gray-800">
                    {new Date(r.attendance_date).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}
                  </td>
                  <td className="px-6 py-3"><span className={`${statusBadge(r.status)} capitalize`}>{r.status}</span></td>
                  <td className="px-6 py-3 text-sm text-gray-500">{r.note || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}