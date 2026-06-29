import { useState, useEffect } from 'react'
import { useSchool } from '../../context/SchoolContext'
import { useAuth } from '../../context/AuthContext'
import timetableService from '../../services/timetableService'
import classService from '../../services/classService'
import subjectService from '../../services/subjectService'
import staffService from '../../services/staffService'
import { MdAdd, MdClose } from 'react-icons/md'
import { toast } from 'react-toastify'
import Swal from 'sweetalert2'

const DAYS    = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']
const PERIODS = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00']

export default function TimetablePage() {
  const { currentSchoolId }     = useSchool()
  const { user }                = useAuth()
  const [classes, setClasses]   = useState([])
  const [subjects, setSubjects] = useState([])
  const [staff, setStaff]       = useState([])
  const [classId, setClassId]   = useState('')
  const [entries, setEntries]   = useState([])
  const [loading, setLoading]   = useState(false)
  const [modal, setModal]       = useState(false)
  const [saving, setSaving]     = useState(false)
  const [form, setForm]         = useState({
    school_id:   currentSchoolId,
    class_id:    '',
    subject_id:  '',
    teacher_id:  '',
    day_of_week: 'Monday',
    start_time:  '08:00',
    end_time:    '09:00',
    room:        '',
  })

  const canEdit = ['super_admin', 'admin'].includes(user?.role)

  useEffect(() => {
    if (!currentSchoolId) return
    loadClasses()
    loadSubjects()
    loadStaff()
  }, [currentSchoolId])

  useEffect(() => {
    if (classId) load()
    else setEntries([])
  }, [classId])

  const load = async () => {
    setLoading(true)
    try {
      const res = await timetableService.getByClass(classId)
      setEntries(res.data.data)
    } catch {
      toast.error('Failed to load timetable')
    } finally {
      setLoading(false)
    }
  }

  const loadClasses  = async () => {
    try { const res = await classService.getAll(currentSchoolId);  setClasses(res.data.data)  } catch { }
  }
  const loadSubjects = async () => {
    try { const res = await subjectService.getAll(currentSchoolId); setSubjects(res.data.data) } catch { }
  }
  const loadStaff    = async () => {
    try { const res = await staffService.getAll(currentSchoolId);   setStaff(res.data.data)    } catch { }
  }

  const openModal = () => {
    setForm({
      school_id:   currentSchoolId,
      class_id:    classId,
      subject_id:  '',
      teacher_id:  '',
      day_of_week: 'Monday',
      start_time:  '08:00',
      end_time:    '09:00',
      room:        '',
    })
    setModal(true)
  }

  const save = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      await timetableService.create(form)
      toast.success('Timetable entry added')
      setModal(false)
      load()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add entry')
    } finally {
      setSaving(false)
    }
  }

  const remove = async (id) => {
    const result = await Swal.fire({
      title: 'Delete Entry?', text: 'This action cannot be undone.', icon: 'warning',
      showCancelButton: true, confirmButtonColor: '#dc2626', cancelButtonColor: '#6b7280',
      confirmButtonText: 'Yes, delete',
    })
    if (!result.isConfirmed) return
    try {
      await timetableService.delete(id)
      toast.success('Entry deleted')
      load()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Delete failed')
    }
  }

  const clearAll = async () => {
    if (!classId) return
    const result = await Swal.fire({
      title: 'Clear Timetable?', text: 'This will delete all entries for this class.', icon: 'warning',
      showCancelButton: true, confirmButtonColor: '#dc2626', cancelButtonColor: '#6b7280',
      confirmButtonText: 'Yes, clear all',
    })
    if (!result.isConfirmed) return
    try {
      await timetableService.clear(classId)
      toast.success('Timetable cleared')
      load()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to clear timetable')
    }
  }

  const byDay = DAYS.reduce((acc, day) => {
    acc[day] = entries.filter(e => e.day_of_week === day).sort((a, b) => a.start_time.localeCompare(b.start_time))
    return acc
  }, {})

  const selectedClass = classes.find(c => String(c.id) === String(classId))

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Timetable</h1>
          <p className="text-gray-500 text-sm mt-1">
            {selectedClass ? `${selectedClass.name} ${selectedClass.arm}` : 'Select a class to view timetable'}
          </p>
        </div>
        {canEdit && classId && (
          <div className="flex items-center gap-3">
            <button onClick={clearAll} className="btn-secondary text-sm text-red-600 border-red-200 hover:bg-red-50">
              Clear All
            </button>
            <button onClick={openModal} className="btn-primary flex items-center gap-2">
              <MdAdd className="text-lg" /> Add Entry
            </button>
          </div>
        )}
      </div>

      {/* Class Selector */}
      <div className="card mb-6">
        <div className="flex items-center gap-4">
          <div>
            <label className="label">Select Class</label>
            <select value={classId} onChange={e => setClassId(e.target.value)} className="input w-auto">
              <option value="">Select a class</option>
              {classes.map(c => <option key={c.id} value={c.id}>{c.name} {c.arm}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* Timetable Grid */}
      {!classId ? (
        <div className="card flex items-center justify-center h-48 text-gray-400">
          Select a class to view its timetable
        </div>
      ) : loading ? (
        <div className="flex items-center justify-center h-48">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-700"></div>
        </div>
      ) : (
        <div className="space-y-4">
          {DAYS.map(day => (
            <div key={day} className="card p-0 overflow-hidden">
              <div className="bg-primary-700 px-6 py-3">
                <h3 className="text-white font-semibold">{day}</h3>
              </div>
              {!byDay[day].length ? (
                <div className="px-6 py-4 text-gray-400 text-sm">No entries for {day}</div>
              ) : (
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="text-left px-6 py-2 text-xs font-semibold text-gray-500 uppercase">Time</th>
                      <th className="text-left px-6 py-2 text-xs font-semibold text-gray-500 uppercase">Subject</th>
                      <th className="text-left px-6 py-2 text-xs font-semibold text-gray-500 uppercase">Teacher</th>
                      <th className="text-left px-6 py-2 text-xs font-semibold text-gray-500 uppercase">Room</th>
                      {canEdit && (
                        <th className="text-left px-6 py-2 text-xs font-semibold text-gray-500 uppercase">Actions</th>
                      )}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {byDay[day].map(e => (
                      <tr key={e.id} className="hover:bg-gray-50">
                        <td className="px-6 py-3 text-sm font-medium text-primary-700">
                          {e.start_time.slice(0, 5)} — {e.end_time.slice(0, 5)}
                        </td>
                        <td className="px-6 py-3 text-sm font-medium text-gray-800">{e.subject_name}</td>
                        <td className="px-6 py-3 text-sm text-gray-600">
                          {e.teacher_first_name ? `${e.teacher_first_name} ${e.teacher_last_name}` : '-'}
                        </td>
                        <td className="px-6 py-3 text-sm text-gray-600">{e.room || '-'}</td>
                        {canEdit && (
                          <td className="px-6 py-3">
                            <button onClick={() => remove(e.id)} className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg" title="Delete">
                              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
                              </svg>
                            </button>
                          </td>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Add Entry Modal */}
      {modal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-lg font-bold text-gray-800">Add Timetable Entry</h2>
              <button onClick={() => setModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <MdClose className="text-xl text-gray-500" />
              </button>
            </div>
            <form onSubmit={save} className="p-6 space-y-4">
              <div>
                <label className="label">Subject *</label>
                <select
                  value={form.subject_id}
                  onChange={e => setForm(prev => ({ ...prev, subject_id: e.target.value }))}
                  className="input" required
                >
                  <option value="">Select subject</option>
                  {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                </select>
              </div>
              <div>
                <label className="label">Teacher</label>
                <select
                  value={form.teacher_id}
                  onChange={e => setForm(prev => ({ ...prev, teacher_id: e.target.value }))}
                  className="input"
                >
                  <option value="">Select teacher (optional)</option>
                  {staff.filter(s => s.role === 'teacher').map(s => (
                    <option key={s.id} value={s.id}>{s.first_name} {s.last_name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label">Day *</label>
                <select
                  value={form.day_of_week}
                  onChange={e => setForm(prev => ({ ...prev, day_of_week: e.target.value }))}
                  className="input" required
                >
                  {DAYS.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">Start Time *</label>
                  <select
                    value={form.start_time}
                    onChange={e => setForm(prev => ({ ...prev, start_time: e.target.value }))}
                    className="input" required
                  >
                    {PERIODS.map(p => <option key={p} value={p}>{p}</option>)}
                  </select>
                </div>
                <div>
                  <label className="label">End Time *</label>
                  <select
                    value={form.end_time}
                    onChange={e => setForm(prev => ({ ...prev, end_time: e.target.value }))}
                    className="input" required
                  >
                    {PERIODS.map(p => <option key={p} value={p}>{p}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="label">Room</label>
                <input
                  value={form.room}
                  onChange={e => setForm(prev => ({ ...prev, room: e.target.value }))}
                  className="input" placeholder="e.g. Room 101"
                />
              </div>
              <div className="flex justify-end gap-3">
                <button type="button" onClick={() => setModal(false)} className="btn-secondary">Cancel</button>
                <button type="submit" disabled={saving} className="btn-primary disabled:opacity-50">
                  {saving ? 'Saving...' : 'Add Entry'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}