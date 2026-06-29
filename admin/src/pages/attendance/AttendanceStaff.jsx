import { useState, useEffect } from 'react'
import { useSchool } from '../../context/SchoolContext'
import attendanceService from '../../services/attendanceService'
import staffService from '../../services/staffService'
import { toast } from 'react-toastify'
import AttendanceNav from './AttendanceNav.jsx'

export default function AttendanceStaff() {
  const { currentSchoolId } = useSchool()
  const [date, setDate]     = useState(new Date().toISOString().split('T')[0])
  const [staff, setStaff]   = useState([])
  const [attendance, setAttendance] = useState({})
  const [loading, setLoading] = useState(false)
  const [saving, setSaving]   = useState(false)

  useEffect(() => {
    if (!currentSchoolId) return
    loadStaff()
  }, [currentSchoolId])

  useEffect(() => {
    if (staff.length && date) loadAttendance()
  }, [date, staff])

  const loadStaff = async () => {
    try {
      const res = await staffService.getAll(currentSchoolId)
      setStaff(res.data.data)
    } catch { toast.error('Failed to load staff') }
  }

  const loadAttendance = async () => {
    setLoading(true)
    try {
      const attRes = await attendanceService.getStaffByDate(currentSchoolId, date)
      const existing = {}
      attRes.data.data.forEach(a => { existing[a.staff_id] = a.status })
      const defaults = {}
      staff.forEach(s => { defaults[s.id] = existing[s.id] || 'present' })
      setAttendance(defaults)
    } catch { toast.error('Failed to load attendance') }
    finally { setLoading(false) }
  }

  const handleStatusChange = (id, status) => {
    setAttendance(prev => ({ ...prev, [id]: status }))
  }

  const handleMarkAll = (status) => {
    const updated = {}
    staff.forEach(s => { updated[s.id] = status })
    setAttendance(updated)
  }

  const handleSave = async () => {
    if (!staff.length) return toast.error('No staff to save')
    setSaving(true)
    try {
      const records = staff.map(s => ({
        school_id: currentSchoolId, staff_id: s.id,
        attendance_date: date, status: attendance[s.id] || 'present',
      }))
      await attendanceService.markStaffBulk({ records })
      toast.success('Staff attendance saved successfully')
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
          <div className="flex items-end gap-2 mt-4">
            <button onClick={() => handleMarkAll('present')} className="btn-secondary text-xs">All Present</button>
            <button onClick={() => handleMarkAll('absent')} className="btn-secondary text-xs">All Absent</button>
          </div>
        </div>
        <button
          onClick={handleSave}
          disabled={saving || !staff.length}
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
        ) : !staff.length ? (
          <div className="flex items-center justify-center h-48 text-gray-400">No staff found</div>
        ) : (
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">#</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Staff</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Staff No</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Role</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {staff.map((s, i) => (
                <tr key={s.id} className="hover:bg-gray-50">
                  <td className="px-6 py-3 text-sm text-gray-500">{i + 1}</td>
                  <td className="px-6 py-3">
                    <div className="flex items-center gap-3">
                      {s.photo_url ? (
                        <img src={`http://localhost:4000${s.photo_url}`} className="w-8 h-8 rounded-full object-cover" />
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-700 text-xs font-semibold">
                          {s.first_name[0]}{s.last_name[0]}
                        </div>
                      )}
                      <span className="text-sm font-medium text-gray-800">{s.first_name} {s.last_name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-3 text-sm text-primary-700 font-medium">{s.staff_no}</td>
                  <td className="px-6 py-3 text-sm text-gray-600 capitalize">{s.role}</td>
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
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}