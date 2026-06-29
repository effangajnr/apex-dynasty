import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import studentService from '../../services/studentService'
import feeService from '../../services/feeService'
import attendanceService from '../../services/attendanceService'
import RoleGuard from '../../components/auth/RoleGuard.jsx'
import { MdArrowBack, MdEdit } from 'react-icons/md'
import { toast } from 'react-toastify'

export default function StudentView() {
  const { id }                  = useParams()
  const navigate                = useNavigate()
  const { user }                = useAuth()
  const [student, setStudent]   = useState(null)
  const [fees, setFees]         = useState([])
  const [attendance, setAttendance] = useState([])
  const [loading, setLoading]   = useState(true)

  useEffect(() => { load() }, [id])

  const load = async () => {
    try {
      const [studentRes, feesRes, attRes] = await Promise.all([
        studentService.getById(id),
        feeService.getAssignmentsByStudent(id),
        attendanceService.getStudentByStudent(id,
          new Date(new Date().getFullYear(), 0, 1).toISOString().split('T')[0],
          new Date().toISOString().split('T')[0]
        ),
      ])
      setStudent(studentRes.data.data)
      setFees(feesRes.data.data     || [])
      setAttendance(attRes.data.data || [])
    } catch {
      toast.error('Failed to load student')
    } finally {
      setLoading(false)
    }
  }

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-700"></div>
    </div>
  )

  if (!student) return (
    <div className="flex items-center justify-center h-64 text-gray-400">Student not found</div>
  )

  const totalDue    = fees.reduce((sum, f) => sum + parseFloat(f.amount_due  || 0), 0)
  const totalPaid   = fees.reduce((sum, f) => sum + parseFloat(f.amount_paid || 0), 0)
  const balance     = totalDue - totalPaid

  const attSummary  = {
    present: attendance.filter(a => a.status === 'present').length,
    absent:  attendance.filter(a => a.status === 'absent').length,
    late:    attendance.filter(a => a.status === 'late').length,
  }
  const attRate = attendance.length
    ? Math.round((attSummary.present / attendance.length) * 100)
    : 0

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/students')} className="p-2 hover:bg-gray-100 rounded-lg">
            <MdArrowBack className="text-xl text-gray-600" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Student Profile</h1>
            <p className="text-gray-500 text-sm mt-1">{student.admission_no}</p>
          </div>
        </div>
        <RoleGuard roles={['super_admin', 'admin']}>
          <button
            onClick={() => navigate(`/students/${id}/edit`)}
            className="btn-primary flex items-center gap-2"
          >
            <MdEdit className="text-lg" /> Edit Student
          </button>
        </RoleGuard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Profile Card */}
        <div className="card flex flex-col items-center text-center gap-3">
          <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-primary-100">
            {student.photo_url ? (
              <img src={`http://localhost:4000${student.photo_url}`} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-primary-100 flex items-center justify-center text-4xl font-bold text-primary-700">
                {student.first_name[0]}{student.last_name[0]}
              </div>
            )}
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-800">
              {student.first_name} {student.middle_name} {student.last_name}
            </h2>
            <p className="text-primary-700 font-medium text-sm">{student.admission_no}</p>
          </div>
          <span className={student.is_active ? 'badge-success' : 'badge-danger'}>
            {student.is_active ? 'Active' : 'Inactive'}
          </span>
          <div className="w-full border-t border-gray-100 pt-3 mt-2 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Class</span>
              <span className="font-medium">{student.class_name} {student.class_arm}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Gender</span>
              <span className="font-medium capitalize">{student.gender}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Religion</span>
              <span className="font-medium">{student.religion || '-'}</span>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-2 space-y-6">

          {/* Personal Info */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Personal Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-gray-500 uppercase font-medium">Date of Birth</p>
                <p className="text-sm text-gray-800 mt-1">
                  {student.date_of_birth ? new Date(student.date_of_birth).toLocaleDateString('en-GB') : '-'}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-medium">Date Admitted</p>
                <p className="text-sm text-gray-800 mt-1">
                  {student.date_admitted ? new Date(student.date_admitted).toLocaleDateString('en-GB') : '-'}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-medium">State of Origin</p>
                <p className="text-sm text-gray-800 mt-1">{student.state_of_origin || '-'}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-medium">Religion</p>
                <p className="text-sm text-gray-800 mt-1">{student.religion || '-'}</p>
              </div>
              <div className="md:col-span-2">
                <p className="text-xs text-gray-500 uppercase font-medium">Address</p>
                <p className="text-sm text-gray-800 mt-1">{student.address || '-'}</p>
              </div>
            </div>
          </div>

          {/* Parent Info */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Parent / Guardian</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-gray-500 uppercase font-medium">Name</p>
                <p className="text-sm text-gray-800 mt-1">
                  {student.parent_first_name
                    ? `${student.parent_first_name} ${student.parent_last_name}`
                    : '-'}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-medium">Relationship</p>
                <p className="text-sm text-gray-800 mt-1 capitalize">{student.parent_relationship || '-'}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-medium">Phone</p>
                <p className="text-sm text-gray-800 mt-1">{student.parent_phone || '-'}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-medium">Email</p>
                <p className="text-sm text-gray-800 mt-1">{student.parent_email || '-'}</p>
              </div>
            </div>
          </div>

          {/* Fee Summary */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">Fee Summary</h3>
              <button
                onClick={() => navigate('/fees/assignments')}
                className="text-xs text-primary-700 hover:underline"
              >
                View all
              </button>
            </div>
            {!fees.length ? (
              <p className="text-sm text-gray-400">No fees assigned</p>
            ) : (
              <>
                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <p className="text-xs text-gray-500">Total Due</p>
                    <p className="text-base font-bold text-gray-800 mt-0.5">₦{totalDue.toLocaleString()}</p>
                  </div>
                  <div className="text-center p-3 bg-green-50 rounded-lg">
                    <p className="text-xs text-gray-500">Total Paid</p>
                    <p className="text-base font-bold text-green-600 mt-0.5">₦{totalPaid.toLocaleString()}</p>
                  </div>
                  <div className={`text-center p-3 rounded-lg ${balance > 0 ? 'bg-red-50' : 'bg-green-50'}`}>
                    <p className="text-xs text-gray-500">Balance</p>
                    <p className={`text-base font-bold mt-0.5 ${balance > 0 ? 'text-red-600' : 'text-green-600'}`}>
                      ₦{balance.toLocaleString()}
                    </p>
                  </div>
                </div>
                <div className="space-y-2">
                  {fees.map(f => (
                    <div key={f.id} className="flex items-center justify-between text-sm py-2 border-b border-gray-50 last:border-0">
                      <span className="text-gray-700">{f.category_name || 'Fee'}</span>
                      <div className="flex items-center gap-3">
                        <span className="text-gray-500">₦{Number(f.amount_due).toLocaleString()}</span>
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium capitalize ${
                          f.status === 'paid'    ? 'bg-green-100 text-green-700' :
                          f.status === 'partial' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-red-100 text-red-700'
                        }`}>{f.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Attendance Summary */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">Attendance This Year</h3>
              <button
                onClick={() => navigate('/attendance/history')}
                className="text-xs text-primary-700 hover:underline"
              >
                View history
              </button>
            </div>
            {!attendance.length ? (
              <p className="text-sm text-gray-400">No attendance records this year</p>
            ) : (
              <div className="grid grid-cols-4 gap-4">
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <p className="text-xl font-bold text-gray-800">{attendance.length}</p>
                  <p className="text-xs text-gray-500 mt-0.5">Total Days</p>
                </div>
                <div className="text-center p-3 bg-green-50 rounded-lg">
                  <p className="text-xl font-bold text-green-600">{attSummary.present}</p>
                  <p className="text-xs text-gray-500 mt-0.5">Present</p>
                </div>
                <div className="text-center p-3 bg-red-50 rounded-lg">
                  <p className="text-xl font-bold text-red-600">{attSummary.absent}</p>
                  <p className="text-xs text-gray-500 mt-0.5">Absent</p>
                </div>
                <div className="text-center p-3 bg-primary-50 rounded-lg">
                  <p className="text-xl font-bold text-primary-700">{attRate}%</p>
                  <p className="text-xs text-gray-500 mt-0.5">Rate</p>
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  )
}