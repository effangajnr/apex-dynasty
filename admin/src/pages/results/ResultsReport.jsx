import { useState, useEffect } from 'react'
import { useSchool } from '../../context/SchoolContext.jsx'
import resultService from '../../services/resultService.js'
import studentService from '../../services/studentService.js'
import classService from '../../services/classService.js'
import settingService from '../../services/settingService.js'
import { toast } from 'react-toastify'
import Swal from 'sweetalert2'
import ResultsNav from './ResultsNav.jsx'

export default function ResultsReport() {
  const { currentSchoolId }         = useSchool()
  const [allStudents, setAllStudents] = useState([])
  const [classes, setClasses]       = useState([])
  const [classId, setClassId]       = useState('')
  const [selectedStudent, setSelectedStudent] = useState(null)
  const [term, setTerm]             = useState('First')
  const [academicYear, setAcademicYear] = useState('')
  const [records, setRecords]       = useState([])
  const [loading, setLoading]       = useState(false)
  const [settings, setSettings]     = useState(null)

  useEffect(() => {
    if (!currentSchoolId) return
    loadStudents()
    loadClasses()
    loadSettings()
  }, [currentSchoolId])

  useEffect(() => {
    if (selectedStudent && academicYear) loadReport()
  }, [selectedStudent, term, academicYear])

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

  const loadStudents = async () => {
    try { const res = await studentService.getAll(currentSchoolId); setAllStudents(res.data.data) } catch { }
  }

  const loadClasses = async () => {
    try { const res = await classService.getAll(currentSchoolId); setClasses(res.data.data) } catch { }
  }

  const loadReport = async () => {
    setLoading(true)
    try {
      const res = await resultService.getByStudent(selectedStudent.id, academicYear, term)
      setRecords(res.data.data)
    } catch { toast.error('Failed to load report') }
    finally { setLoading(false) }
  }

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: 'Delete Result?', text: 'This action cannot be undone.', icon: 'warning',
      showCancelButton: true, confirmButtonColor: '#dc2626', cancelButtonColor: '#6b7280',
      confirmButtonText: 'Yes, delete',
    })
    if (!result.isConfirmed) return
    try {
      await resultService.delete(id)
      toast.success('Result deleted')
      loadReport()
    } catch (err) { toast.error(err.response?.data?.message || 'Delete failed') }
  }

  const yearOptions = () => {
    if (!settings?.academic_year) return []
    const years = [settings.academic_year]
    const start = parseInt(settings.academic_year.split('/')[0])
    for (let i = 1; i <= 3; i++) years.push(`${start - i}/${start - i + 1}`)
    return years
  }

  const filteredStudents = classId
    ? allStudents.filter(s => String(s.current_class_id) === String(classId))
    : allStudents

  const grandTotal = records.reduce((sum, r) => sum + parseFloat(r.total_score || 0), 0)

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
            <label className="label">Filter by Class</label>
            <select value={classId} onChange={e => { setClassId(e.target.value); setSelectedStudent(null); setRecords([]) }} className="input w-auto">
              <option value="">All Classes</option>
              {classes.map(c => <option key={c.id} value={c.id}>{c.name} {c.arm}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Select Student *</label>
            <select
              value={selectedStudent?.id || ''}
              onChange={e => {
                const s = allStudents.find(s => String(s.id) === e.target.value)
                setSelectedStudent(s || null)
                setRecords([])
              }}
              className="input w-auto"
            >
              <option value="">Select student</option>
              {filteredStudents.map(s => (
                <option key={s.id} value={s.id}>{s.first_name} {s.last_name} ({s.admission_no})</option>
              ))}
            </select>
          </div>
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
        </div>
      </div>

      {selectedStudent && (
        <div className="card">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
            <div>
              <h3 className="text-lg font-bold text-gray-800">{selectedStudent.first_name} {selectedStudent.last_name}</h3>
              <p className="text-sm text-primary-700">{selectedStudent.admission_no}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500">Academic Year</p>
              <p className="font-medium text-gray-800">{academicYear} — {term} Term</p>
            </div>
          </div>

          {loading ? (
            <div className="flex items-center justify-center h-32">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-700"></div>
            </div>
          ) : !records.length ? (
            <div className="flex items-center justify-center h-32 text-gray-400">No results found for this term</div>
          ) : (
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">#</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Subject</th>
                  <th className="text-center px-6 py-3 text-xs font-semibold text-gray-500 uppercase">CA</th>
                  <th className="text-center px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Exam</th>
                  <th className="text-center px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Total</th>
                  <th className="text-center px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Grade</th>
                  <th className="text-center px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Remark</th>
                  <th className="text-center px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {records.map((r, i) => (
                  <tr key={r.id} className="hover:bg-gray-50">
                    <td className="px-6 py-3 text-sm text-gray-500">{i + 1}</td>
                    <td className="px-6 py-3 text-sm font-medium text-gray-800">{r.subject_name}</td>
                    <td className="px-6 py-3 text-center text-sm">{r.ca_score}</td>
                    <td className="px-6 py-3 text-center text-sm">{r.exam_score}</td>
                    <td className="px-6 py-3 text-center font-bold text-gray-800">{r.total_score}</td>
                    <td className="px-6 py-3 text-center">
                      <span className={`font-bold text-sm ${r.grade === 'A' ? 'text-green-600' : r.grade === 'F' ? 'text-red-600' : 'text-gray-800'}`}>
                        {r.grade}
                      </span>
                    </td>
                    <td className="px-6 py-3 text-center text-sm text-gray-600">{r.remark}</td>
                    <td className="px-6 py-3 text-center">
                      <button onClick={() => handleDelete(r.id)} className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
                        </svg>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="bg-gray-50 border-t-2 border-gray-200">
                <tr>
                  <td colSpan="4" className="px-6 py-3 text-sm font-semibold text-gray-700">Grand Total</td>
                  <td className="px-6 py-3 text-center font-bold text-primary-700 text-lg">{grandTotal.toFixed(1)}</td>
                  <td colSpan="3"></td>
                </tr>
              </tfoot>
            </table>
          )}
        </div>
      )}
    </div>
  )
}