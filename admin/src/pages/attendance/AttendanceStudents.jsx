import { useState, useEffect } from 'react'
import { useSchool } from '../../context/SchoolContext'
import attendanceService from '../../services/attendanceService'
import classService from '../../services/classService'
import studentService from '../../services/studentService'
import { MdVisibility, MdClose } from 'react-icons/md'
import { toast } from 'react-toastify'
import AttendanceNav from './AttendanceNav.jsx'

export default function AttendanceStudents() {
  const { currentSchoolId }     = useSchool()
  const [date, setDate]         = useState(new Date().toISOString().split('T')[0])
  const [classes, setClasses]   = useState([])
  const [classId, setClassId]   = useState('')
  const [students, setStudents] = useState([])
  const [allStudents, setAllStudents] = useState([])
  const [attendance, setAttendance]   = useState({})
  const [loading, setLoading]   = useState(false)
  const [saving, setSaving]     = useState(false)

  // Modal
  const [modalStudent, setModalStudent] = useState(null)
  const [modalRecords, setModalRecords] = useState([])
  const [modalLoading, setModalLoading] = useState(false)
  const [modalFrom, setModalFrom]       = useState(() => {
    const d = new Date(); d.setMonth(d.getMonth() - 1); return d.toISOString().split('T')[0]
  })
  const [modalTo, setModalTo] = useState(new Date().toISOString().split('T')[0])

  useEffect(() => {
    if (!currentSchoolId) return
    loadClasses()
    loadAllStudents()
  }, [currentSchoolId])

  useEffect(() => {
    if (classId && date && allStudents.length) loadAttendance()
  }, [classId, date, allStudents])

  useEffect(() => {
    if (modalStudent) loadModalHistory()
  }, [modalStudent, modalFrom, modalTo])

  const loadClasses = async () => {
    try {
      const res = await classService.getAll(currentSchoolId)
      setClasses(res.data.data)
    } catch { toast.error('Failed to load classes') }
  }

  const loadAllStudents = async () => {
    try {
      const res = await studentService.getAll(currentSchoolId)
      setAllStudents(res.data.data)
    } catch { toast.error('Failed to load students') }
  }

  const loadAttendance = async () => {
    setLoading(true)
    try {
      const classStudents = allStudents.filter(s => String(s.current_class_id) === String(classId))
      const attRes = await attendanceService.getStudentByClassDate(classId, date)
      const existing = {}
      attRes.data.data.forEach(a => { existing[a.student_id] = a.status })
      const defaults = {}
      classStudents.forEach(s => { defaults[s.id] = existing[s.id] || 'present' })
      setStudents(classStudents)
      setAttendance(defaults)
    } catch { toast.error('Failed to load attendance') }
    finally { setLoading(false) }
  }

  const loadModalHistory = async () => {
    setModalLoading(true)
    try {
      const res = await attendanceService.getStudentByStudent(modalStudent.id, modalFrom, modalTo)
      setModalRecords(res.data.data)
    } catch { toast.error('Failed to load history') }
    finally { setModalLoading(false) }
  }

  const handleStatusChange = (id, status) => {
    setAttendance(prev => ({ ...prev, [id]: status }))
  }

  const handleMarkAll = (status) => {
    const updated = {}
    students.forEach(s => { updated[s.id] = status })
    setAttendance(updated)
  }

  const handleSave = async () => {
    if (!students.length) return toast.error('No students to save')
    setSaving(true)
    try {
      const records = students.map(s => ({
        school_id: currentSchoolId, student_id: s.id,
        class_id: classId, attendance_date: date,
        status: attendance[s.id] || 'present',
      }))
      await attendanceService.markStudentBulk({ records })
      toast.success('Attendance saved successfully')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save attendance')
    } finally { setSaving(false) }
  }

  const statusOptions = ['present', 'absent', 'late', 'excused']

  const statusColor = (status) => {
    const map = {
      present: 'bg-green-100 text-green-800',
      absent:  'bg-red-100 text-red-800',
      late:    'bg-yellow-100 text-yellow-800',
      excused: 'bg-blue-100 text-blue-800',
    }
    return map[status] || 'bg-gray-100 text-gray-800'
  }

  const statusBadge = (status) => {
    const map = {
      present: 'badge-success',
      absent:  'badge-danger',
      late:    'badge-warning',
      excused: 'badge-info',
    }
    return map[status] || 'badge-info'
  }

  const modalSummary = {
    present: modalRecords.filter(r => r.status === 'present').length,
    absent:  modalRecords.filter(r => r.status === 'absent').length,
    late:    modalRecords.filter(r => r.status === 'late').length,
    excused: modalRecords.filter(r => r.status === 'excused').length,
  }

  const modalRate = modalRecords.length
    ? Math.round((modalSummary.present / modalRecords.length) * 100) : 0

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Attendance</h1>
        <p className="text-gray-500 text-sm mt-1">Mark and view attendance records</p>
      </div>

      <AttendanceNav />

      <div className="flex items-center justify-between mb-4">
        <div className="card flex flex-wrap items-center gap-4 py-3">
          <div>
            <label className="label">Date</label>
            <input type="date" value={date} onChange={e => setDate(e.target.value)} className="input w-auto" />
          </div>
          <div>
            <label className="label">Class</label>
            <select value={classId} onChange={e => setClassId(e.target.value)} className="input w-auto">
              <option value="">Select class</option>
              {classes.map(c => <option key={c.id} value={c.id}>{c.name} {c.arm}</option>)}
            </select>
          </div>
          <div className="flex items-end gap-2 mt-4">
            <button onClick={() => handleMarkAll('present')} className="btn-secondary text-xs">All Present</button>
            <button onClick={() => handleMarkAll('absent')} className="btn-secondary text-xs">All Absent</button>
          </div>
        </div>
        <button
          onClick={handleSave}
          disabled={saving || !students.length}
          className="btn-primary disabled:opacity-50"
        >
          {saving ? 'Saving...' : 'Save Attendance'}
        </button>
      </div>

      <div className="card p-0 overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center h-48">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-700"></div>
          </div>
        ) : !students.length ? (
          <div className="flex items-center justify-center h-48 text-gray-400">
            {!classId ? 'Select a class to mark attendance' : 'No students in this class'}
          </div>
        ) : (
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">#</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Student</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Admission No</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Status</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">History</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {students.map((s, i) => (
                <tr key={s.id} className="hover:bg-gray-50">
                  <td className="px-6 py-3 text-sm text-gray-500">{i + 1}</td>
                  <td className="px-6 py-3">
                    <div className="flex items-center gap-3">
                      {s.photo_url ? (
                        <img src={`http://localhost:4000${s.photo_url}`} className="w-8 h-8 rounded-full object-cover" />
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 text-xs font-semibold">
                          {s.first_name[0]}{s.last_name[0]}
                        </div>
                      )}
                      <span className="text-sm font-medium text-gray-800">{s.first_name} {s.last_name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-3 text-sm text-primary-700 font-medium">{s.admission_no}</td>
                  <td className="px-6 py-3">
                    <div className="flex gap-2 flex-wrap">
                      {statusOptions.map(st => (
                        <button key={st} onClick={() => handleStatusChange(s.id, st)}
                          className={`px-3 py-1 rounded-full text-xs font-medium capitalize transition-colors ${
                            attendance[s.id] === st ? statusColor(st) : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
                          }`}
                        >{st}</button>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-3">
                    <button
                      onClick={() => setModalStudent(s)}
                      className="p-1.5 text-green-600 hover:bg-green-50 rounded-lg"
                      title="View history"
                    >
                      <MdVisibility className="text-lg" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* History Modal */}
      {modalStudent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div>
                <h2 className="text-lg font-bold text-gray-800">{modalStudent.first_name} {modalStudent.last_name}</h2>
                <p className="text-sm text-primary-700">{modalStudent.admission_no}</p>
              </div>
              <button onClick={() => { setModalStudent(null); setModalRecords([]) }} className="p-2 hover:bg-gray-100 rounded-lg">
                <MdClose className="text-xl text-gray-500" />
              </button>
            </div>
            <div className="px-6 py-4 border-b border-gray-100 flex flex-wrap gap-4">
              <div>
                <label className="label">From</label>
                <input type="date" value={modalFrom} onChange={e => setModalFrom(e.target.value)} className="input w-auto" />
              </div>
              <div>
                <label className="label">To</label>
                <input type="date" value={modalTo} onChange={e => setModalTo(e.target.value)} className="input w-auto" />
              </div>
            </div>
            {modalRecords.length > 0 && (
              <div className="px-6 py-4 grid grid-cols-5 gap-3 border-b border-gray-100">
                <div className="text-center"><p className="text-xl font-bold text-gray-800">{modalRecords.length}</p><p className="text-xs text-gray-500">Total</p></div>
                <div className="text-center"><p className="text-xl font-bold text-green-600">{modalSummary.present}</p><p className="text-xs text-gray-500">Present</p></div>
                <div className="text-center"><p className="text-xl font-bold text-red-600">{modalSummary.absent}</p><p className="text-xs text-gray-500">Absent</p></div>
                <div className="text-center"><p className="text-xl font-bold text-yellow-600">{modalSummary.late}</p><p className="text-xs text-gray-500">Late</p></div>
                <div className="text-center"><p className="text-xl font-bold text-primary-700">{modalRate}%</p><p className="text-xs text-gray-500">Rate</p></div>
              </div>
            )}
            <div className="overflow-y-auto flex-1">
              {modalLoading ? (
                <div className="flex items-center justify-center h-48">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-700"></div>
                </div>
              ) : !modalRecords.length ? (
                <div className="flex items-center justify-center h-48 text-gray-400">No records found</div>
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
                    {modalRecords.map((r, i) => (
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
        </div>
      )}
    </div>
  )
}