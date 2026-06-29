import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import staffService from '../../services/staffService'
import salaryService from '../../services/salaryService'
import attendanceService from '../../services/attendanceService'
import RoleGuard from '../../components/auth/RoleGuard.jsx'
import { MdArrowBack, MdEdit } from 'react-icons/md'
import { toast } from 'react-toastify'

export default function StaffView() {
  const { id }                  = useParams()
  const navigate                = useNavigate()
  const { user }                = useAuth()
  const [staff, setStaff]       = useState(null)
  const [salary, setSalary]     = useState([])
  const [attendance, setAttendance] = useState([])
  const [loading, setLoading]   = useState(true)

  useEffect(() => { load() }, [id])

  const load = async () => {
    try {
      const [staffRes, salaryRes, attRes] = await Promise.all([
        staffService.getById(id),
        salaryService.getByStaff(id),
        attendanceService.getStaffByStaff(id,
          new Date(new Date().getFullYear(), 0, 1).toISOString().split('T')[0],
          new Date().toISOString().split('T')[0]
        ),
      ])
      setStaff(staffRes.data.data)
      setSalary(salaryRes.data.data     || [])
      setAttendance(attRes.data.data    || [])
    } catch {
      toast.error('Failed to load staff')
    } finally {
      setLoading(false)
    }
  }

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-700"></div>
    </div>
  )

  if (!staff) return (
    <div className="flex items-center justify-center h-64 text-gray-400">Staff not found</div>
  )

  // Salary summary
  const totalEarned = salary
    .filter(v => v.status === 'paid')
    .reduce((sum, v) => sum + parseFloat(v.net_salary || 0), 0)

  const lastVoucher = salary[0] || null

  // Attendance summary
  const attSummary = {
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
          <button onClick={() => navigate('/staff')} className="p-2 hover:bg-gray-100 rounded-lg">
            <MdArrowBack className="text-xl text-gray-600" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Staff Profile</h1>
            <p className="text-gray-500 text-sm mt-1">{staff.staff_no}</p>
          </div>
        </div>
        <RoleGuard roles={['super_admin', 'admin']}>
          <button
            onClick={() => navigate(`/staff/${id}/edit`)}
            className="btn-primary flex items-center gap-2"
          >
            <MdEdit className="text-lg" /> Edit Staff
          </button>
        </RoleGuard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Profile Card */}
        <div className="card flex flex-col items-center text-center gap-3">
          <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-green-100">
            {staff.photo_url ? (
              <img src={`http://localhost:4000${staff.photo_url}`} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-green-100 flex items-center justify-center text-4xl font-bold text-green-700">
                {staff.first_name[0]}{staff.last_name[0]}
              </div>
            )}
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-800">
              {staff.first_name} {staff.last_name}
            </h2>
            <p className="text-green-700 font-medium text-sm">{staff.staff_no}</p>
          </div>
          <span className={staff.is_active ? 'badge-success' : 'badge-danger'}>
            {staff.is_active ? 'Active' : 'Inactive'}
          </span>
          <div className="w-full border-t border-gray-100 pt-3 mt-2 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Role</span>
              <span className="font-medium capitalize">{staff.role || '-'}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Department</span>
              <span className="font-medium">{staff.department || '-'}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Gender</span>
              <span className="font-medium capitalize">{staff.gender || '-'}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Qualification</span>
              <span className="font-medium">{staff.qualification || '-'}</span>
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
                  {staff.date_of_birth
                    ? new Date(staff.date_of_birth).toLocaleDateString('en-GB')
                    : '-'}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-medium">Date Hired</p>
                <p className="text-sm text-gray-800 mt-1">
                  {staff.date_hired
                    ? new Date(staff.date_hired).toLocaleDateString('en-GB')
                    : '-'}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-medium">Phone</p>
                <p className="text-sm text-gray-800 mt-1">{staff.phone || '-'}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-medium">Email</p>
                <p className="text-sm text-gray-800 mt-1">{staff.email || '-'}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-medium">Qualification</p>
                <p className="text-sm text-gray-800 mt-1">{staff.qualification || '-'}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-medium">Department</p>
                <p className="text-sm text-gray-800 mt-1">{staff.department || '-'}</p>
              </div>
            </div>
          </div>

          {/* Salary Summary — only admin/super/principal */}
          <RoleGuard roles={['super_admin', 'admin', 'principal']}>
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-800">Salary Summary</h3>
                <button
                  onClick={() => navigate('/salary')}
                  className="text-xs text-primary-700 hover:underline"
                >
                  View all
                </button>
              </div>
              {!salary.length ? (
                <p className="text-sm text-gray-400">No salary records found</p>
              ) : (
                <>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="text-center p-3 bg-green-50 rounded-lg">
                      <p className="text-xs text-gray-500">Total Earned (Paid)</p>
                      <p className="text-base font-bold text-green-600 mt-0.5">
                        ₦{totalEarned.toLocaleString()}
                      </p>
                    </div>
                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <p className="text-xs text-gray-500">Total Vouchers</p>
                      <p className="text-base font-bold text-gray-800 mt-0.5">{salary.length}</p>
                    </div>
                  </div>
                  {lastVoucher && (
                    <div className="border border-gray-100 rounded-lg p-3">
                      <p className="text-xs text-gray-500 mb-2 font-medium uppercase">Last Voucher</p>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-700">{lastVoucher.month} {lastVoucher.year}</span>
                        <span className="font-bold text-primary-700">₦{Number(lastVoucher.net_salary).toLocaleString()}</span>
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium capitalize ${
                          lastVoucher.status === 'paid'     ? 'bg-green-100 text-green-700' :
                          lastVoucher.status === 'approved' ? 'bg-blue-100 text-blue-700' :
                          'bg-yellow-100 text-yellow-700'
                        }`}>{lastVoucher.status}</span>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </RoleGuard>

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