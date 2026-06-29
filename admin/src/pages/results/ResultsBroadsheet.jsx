import { useState, useEffect } from 'react'
import { useSchool } from '../../context/SchoolContext'
import resultService from '../../services/resultService'
import classService from '../../services/classService'
import settingService from '../../services/settingService'
import { toast } from 'react-toastify'
import ResultsNav from './ResultsNav.jsx'

export default function ResultsBroadsheet() {
  const { currentSchoolId }     = useSchool()
  const [classes, setClasses]   = useState([])
  const [classId, setClassId]   = useState('')
  const [term, setTerm]         = useState('First')
  const [academicYear, setAcademicYear] = useState('')
  const [broadsheet, setBroadsheet]     = useState([])
  const [loading, setLoading]           = useState(false)
  const [settings, setSettings]         = useState(null)

  useEffect(() => {
    if (!currentSchoolId) return
    loadClasses()
    loadSettings()
  }, [currentSchoolId])

  const loadSettings = async () => {
    try {
      const res = await settingService.get(currentSchoolId)
      if (res.data.data) {
        setSettings(res.data.data)
        setAcademicYear(res.data.data.academic_year)
        setTerm(res.data.data.current_term)
      }
    } catch { }
  }

  const loadClasses = async () => {
    try { const res = await classService.getAll(currentSchoolId); setClasses(res.data.data) } catch { }
  }

  const load = async () => {
    if (!classId || !academicYear) return toast.error('Select class and academic year')
    setLoading(true)
    try {
      const res = await resultService.getByClass(classId, academicYear, term)
      setBroadsheet(res.data.data)
    } catch { toast.error('Failed to load broadsheet') }
    finally { setLoading(false) }
  }

  const yearOptions = () => {
    if (!settings?.academic_year) return []
    const years = [settings.academic_year]
    const start = parseInt(settings.academic_year.split('/')[0])
    for (let i = 1; i <= 3; i++) years.push(`${start - i}/${start - i + 1}`)
    return years
  }

  const byStudent = broadsheet.reduce((acc, r) => {
    if (!acc[r.student_id]) {
      acc[r.student_id] = { student_id: r.student_id, first_name: r.first_name, last_name: r.last_name, admission_no: r.admission_no, subjects: {}, total: 0, count: 0 }
    }
    acc[r.student_id].subjects[r.subject_name] = r
    acc[r.student_id].total += parseFloat(r.total_score) || 0
    acc[r.student_id].count += 1
    return acc
  }, {})

  const students = Object.values(byStudent)
    .sort((a, b) => b.total - a.total)
    .map((s, i) => ({ ...s, position: i + 1, average: s.count ? (s.total / s.count).toFixed(1) : 0 }))

  const subjectNames = [...new Set(broadsheet.map(r => r.subject_name))]

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Results</h1>
        <p className="text-gray-500 text-sm mt-1">Enter and manage student results</p>
      </div>

      <ResultsNav />

      <div className="card mb-6">
        <div className="flex flex-wrap items-center gap-4">
          <div>
            <label className="label">Academic Year *</label>
            <select value={academicYear} onChange={e => setAcademicYear(e.target.value)} className="input w-auto">
              <option value="">Select year</option>
              {yearOptions().map(y => <option key={y} value={y}>{y}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Term *</label>
            <select value={term} onChange={e => setTerm(e.target.value)} className="input w-auto">
              <option value="First">First Term</option>
              <option value="Second">Second Term</option>
              <option value="Third">Third Term</option>
            </select>
          </div>
          <div>
            <label className="label">Class *</label>
            <select value={classId} onChange={e => setClassId(e.target.value)} className="input w-auto">
              <option value="">Select class</option>
              {classes.map(c => <option key={c.id} value={c.id}>{c.name} {c.arm}</option>)}
            </select>
          </div>
          <div className="flex items-end mt-4">
            <button onClick={load} disabled={loading} className="btn-primary disabled:opacity-50">
              {loading ? 'Loading...' : 'Load Broadsheet'}
            </button>
          </div>
        </div>
      </div>

      <div className="card p-0 overflow-x-auto">
        {loading ? (
          <div className="flex items-center justify-center h-48">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-700"></div>
          </div>
        ) : !broadsheet.length ? (
          <div className="flex items-center justify-center h-48 text-gray-400">
            Select filters and click Load Broadsheet
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Pos</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Student</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Adm No</th>
                {subjectNames.map(s => (
                  <th key={s} className="text-center px-4 py-3 text-xs font-semibold text-gray-500 uppercase">{s}</th>
                ))}
                <th className="text-center px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Total</th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Avg</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {students.map(s => (
                <tr key={s.student_id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-bold text-primary-700">{s.position}</td>
                  <td className="px-4 py-3 font-medium text-gray-800">{s.first_name} {s.last_name}</td>
                  <td className="px-4 py-3 text-primary-700">{s.admission_no}</td>
                  {subjectNames.map(sub => (
                    <td key={sub} className="px-4 py-3 text-center">
                      {s.subjects[sub] ? (
                        <span className={`font-medium ${s.subjects[sub].grade === 'A' ? 'text-green-600' : s.subjects[sub].grade === 'F' ? 'text-red-600' : 'text-gray-800'}`}>
                          {s.subjects[sub].total_score} ({s.subjects[sub].grade})
                        </span>
                      ) : '-'}
                    </td>
                  ))}
                  <td className="px-4 py-3 text-center font-bold text-gray-800">{s.total.toFixed(1)}</td>
                  <td className="px-4 py-3 text-center font-bold text-primary-700">{s.average}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}