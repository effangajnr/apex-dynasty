import { useState, useEffect } from 'react'
import { useSchool } from '../../context/SchoolContext'
import resultService from '../../services/resultService'
import classService from '../../services/classService'
import subjectService from '../../services/subjectService'
import studentService from '../../services/studentService'
import settingService from '../../services/settingService'
import { MdClose, MdVisibility } from 'react-icons/md'
import { toast } from 'react-toastify'
import ResultsNav from './ResultsNav.jsx'

export default function ResultsEnter() {
  const { currentSchoolId }         = useSchool()
  const [classes, setClasses]       = useState([])
  const [subjects, setSubjects]     = useState([])
  const [allStudents, setAllStudents] = useState([])
  const [students, setStudents]     = useState([])
  const [classId, setClassId]       = useState('')
  const [subjectId, setSubjectId]   = useState('')
  const [term, setTerm]             = useState('First')
  const [academicYear, setAcademicYear] = useState('')
  const [scores, setScores]         = useState({})
  const [saving, setSaving]         = useState(false)
  const [settings, setSettings]     = useState(null)

  // Modal
  const [modalStudent, setModalStudent] = useState(null)
  const [modalRecords, setModalRecords] = useState([])
  const [modalLoading, setModalLoading] = useState(false)
  const [modalTerm, setModalTerm]       = useState('First')
  const [modalYear, setModalYear]       = useState('')

  useEffect(() => {
    if (!currentSchoolId) return
    loadClasses()
    loadSubjects()
    loadAllStudents()
    loadSettings()
  }, [currentSchoolId])

  useEffect(() => {
    if (classId) loadStudents()
    else setStudents([])
  }, [classId, allStudents])

  useEffect(() => {
    if (modalStudent && modalYear) loadModalReport()
  }, [modalStudent, modalTerm, modalYear])

  const loadSettings = async () => {
    try {
      const res = await settingService.get(currentSchoolId)
      if (res.data.data) {
        setSettings(res.data.data)
        setAcademicYear(res.data.data.academic_year)
        setTerm(res.data.data.current_term)
        setModalYear(res.data.data.academic_year)
        setModalTerm(res.data.data.current_term)
      }
    } catch { }
  }

  const loadClasses = async () => {
    try { const res = await classService.getAll(currentSchoolId); setClasses(res.data.data) } catch { }
  }

  const loadSubjects = async () => {
    try { const res = await subjectService.getAll(currentSchoolId); setSubjects(res.data.data) } catch { }
  }

  const loadAllStudents = async () => {
    try { const res = await studentService.getAll(currentSchoolId); setAllStudents(res.data.data) } catch { }
  }

  const loadStudents = () => {
    const filtered = allStudents.filter(s => String(s.current_class_id) === String(classId))
    setStudents(filtered)
    const defaults = {}
    filtered.forEach(s => { defaults[s.id] = { ca_score: '', exam_score: '' } })
    setScores(defaults)
  }

  const loadModalReport = async () => {
    if (!modalYear) return
    setModalLoading(true)
    try {
      const res = await resultService.getByStudent(modalStudent.id, modalYear, modalTerm)
      setModalRecords(res.data.data)
    } catch { toast.error('Failed to load report') }
    finally { setModalLoading(false) }
  }

  const handleScoreChange = (studentId, field, value) => {
    setScores(prev => ({ ...prev, [studentId]: { ...prev[studentId], [field]: value } }))
  }

  const getGrade = (total) => {
    if (total >= 70) return 'A'
    if (total >= 60) return 'B'
    if (total >= 50) return 'C'
    if (total >= 45) return 'D'
    if (total >= 40) return 'E'
    return 'F'
  }

  const getRemark = (grade) => {
    const map = { A: 'Excellent', B: 'Very Good', C: 'Good', D: 'Pass', E: 'Weak Pass', F: 'Fail' }
    return map[grade] || '-'
  }

  const handleSave = async () => {
    if (!classId || !subjectId || !academicYear) return toast.error('Select class, subject and academic year')
    if (!students.length) return toast.error('No students in this class')
    setSaving(true)
    try {
      const records = students.map(s => {
        const ca = parseFloat(scores[s.id]?.ca_score) || 0
        const exam = parseFloat(scores[s.id]?.exam_score) || 0
        const total = ca + exam
        const grade = getGrade(total)
        return { school_id: currentSchoolId, student_id: s.id, class_id: classId, subject_id: subjectId, academic_year: academicYear, term, ca_score: ca, exam_score: exam, grade, remark: getRemark(grade) }
      })
      await resultService.createBulk({ records })
      toast.success('Results saved successfully')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save results')
    } finally { setSaving(false) }
  }

  const yearOptions = () => {
    if (!settings?.academic_year) return []
    const years = [settings.academic_year]
    const start = parseInt(settings.academic_year.split('/')[0])
    for (let i = 1; i <= 3; i++) years.push(`${start - i}/${start - i + 1}`)
    return years
  }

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
          <div>
            <label className="label">Subject *</label>
            <select value={subjectId} onChange={e => setSubjectId(e.target.value)} className="input w-auto">
              <option value="">Select subject</option>
              {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </div>
          <div className="flex items-end mt-4">
            <button onClick={handleSave} disabled={saving} className="btn-primary disabled:opacity-50">
              {saving ? 'Saving...' : 'Save Results'}
            </button>
          </div>
        </div>
      </div>

      <div className="card p-0 overflow-hidden">
        {!students.length ? (
          <div className="flex items-center justify-center h-48 text-gray-400">
            {!classId ? 'Select a class to enter results' : 'No students in this class'}
          </div>
        ) : (
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">#</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Student</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Adm No</th>
                <th className="text-center px-6 py-3 text-xs font-semibold text-gray-500 uppercase">CA (40)</th>
                <th className="text-center px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Exam (60)</th>
                <th className="text-center px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Total</th>
                <th className="text-center px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Grade</th>
                <th className="text-center px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Report</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {students.map((s, i) => {
                const ca    = parseFloat(scores[s.id]?.ca_score)   || 0
                const exam  = parseFloat(scores[s.id]?.exam_score) || 0
                const total = ca + exam
                const hasScore = scores[s.id]?.ca_score !== '' || scores[s.id]?.exam_score !== ''
                const grade = hasScore ? getGrade(total) : '-'
                return (
                  <tr key={s.id} className="hover:bg-gray-50">
                    <td className="px-6 py-3 text-sm text-gray-500">{i + 1}</td>
                    <td className="px-6 py-3 text-sm font-medium text-gray-800">{s.first_name} {s.last_name}</td>
                    <td className="px-6 py-3 text-sm text-primary-700 font-medium">{s.admission_no}</td>
                    <td className="px-6 py-3 text-center">
                      <input type="number" min="0" max="40"
                        value={scores[s.id]?.ca_score}
                        onChange={e => handleScoreChange(s.id, 'ca_score', e.target.value)}
                        className="input w-20 text-center" placeholder="0"
                      />
                    </td>
                    <td className="px-6 py-3 text-center">
                      <input type="number" min="0" max="60"
                        value={scores[s.id]?.exam_score}
                        onChange={e => handleScoreChange(s.id, 'exam_score', e.target.value)}
                        className="input w-20 text-center" placeholder="0"
                      />
                    </td>
                    <td className="px-6 py-3 text-center text-sm font-bold text-gray-800">{hasScore ? total : '-'}</td>
                    <td className="px-6 py-3 text-center">
                      <span className={`text-sm font-bold ${grade === 'A' ? 'text-green-600' : grade === 'F' ? 'text-red-600' : 'text-gray-800'}`}>{grade}</span>
                    </td>
                    <td className="px-6 py-3 text-center">
                      <button onClick={() => { setModalStudent(s); setModalYear(academicYear); setModalTerm(term) }}
                        className="p-1.5 text-green-600 hover:bg-green-50 rounded-lg" title="View report">
                        <MdVisibility className="text-lg" />
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        )}
      </div>

      {/* Modal */}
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
            <div className="px-6 py-4 flex flex-wrap gap-4 border-b border-gray-100">
              <div>
                <label className="label">Academic Year</label>
                <select value={modalYear} onChange={e => setModalYear(e.target.value)} className="input w-auto">
                  <option value="">Select year</option>
                  {yearOptions().map(y => <option key={y} value={y}>{y}</option>)}
                </select>
              </div>
              <div>
                <label className="label">Term</label>
                <select value={modalTerm} onChange={e => setModalTerm(e.target.value)} className="input w-auto">
                  <option value="First">First Term</option>
                  <option value="Second">Second Term</option>
                  <option value="Third">Third Term</option>
                </select>
              </div>
            </div>
            <div className="overflow-y-auto flex-1">
              {modalLoading ? (
                <div className="flex items-center justify-center h-48">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-700"></div>
                </div>
              ) : !modalRecords.length ? (
                <div className="flex items-center justify-center h-48 text-gray-400">No results found</div>
              ) : (
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Subject</th>
                      <th className="text-center px-6 py-3 text-xs font-semibold text-gray-500 uppercase">CA</th>
                      <th className="text-center px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Exam</th>
                      <th className="text-center px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Total</th>
                      <th className="text-center px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Grade</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {modalRecords.map(r => (
                      <tr key={r.id} className="hover:bg-gray-50">
                        <td className="px-6 py-3 text-sm font-medium text-gray-800">{r.subject_name}</td>
                        <td className="px-6 py-3 text-center text-sm">{r.ca_score}</td>
                        <td className="px-6 py-3 text-center text-sm">{r.exam_score}</td>
                        <td className="px-6 py-3 text-center font-bold text-gray-800">{r.total_score}</td>
                        <td className="px-6 py-3 text-center">
                          <span className={`font-bold ${r.grade === 'A' ? 'text-green-600' : r.grade === 'F' ? 'text-red-600' : 'text-gray-800'}`}>{r.grade}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-gray-50 border-t border-gray-200">
                    <tr>
                      <td className="px-6 py-3 text-sm font-semibold text-gray-700">Total</td>
                      <td colSpan="2"></td>
                      <td className="px-6 py-3 text-center font-bold text-primary-700">
                        {modalRecords.reduce((sum, r) => sum + parseFloat(r.total_score || 0), 0).toFixed(1)}
                      </td>
                      <td></td>
                    </tr>
                  </tfoot>
                </table>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}