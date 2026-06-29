import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSchool } from '../../context/SchoolContext'
import { useAuth } from '../../context/AuthContext'
import api from '../../services/api'
import {
  MdSchool, MdPeople, MdClass, MdPayment,
  MdAttachMoney, MdInbox, MdCampaign, MdTrendingUp,
} from 'react-icons/md'

export default function Dashboard() {
  const { currentSchoolId, currentSchool } = useSchool()
  const { user }                           = useAuth()
  const navigate                           = useNavigate()
  const [stats, setStats]                  = useState(null)
  const [announcements, setAnnouncements]  = useState([])
  const [recentStudents, setRecentStudents] = useState([])
  const [loading, setLoading]              = useState(true)

  useEffect(() => {
    if (!currentSchoolId) return
    load()
  }, [currentSchoolId])

  const load = async () => {
    setLoading(true)
    try {
    const [studentsRes, staffRes, classesRes, parentsRes, admissionsRes, announcementsRes, paymentsRes] =
    await Promise.all([
        api.get('/students',      { params: { school_id: currentSchoolId } }),
        api.get('/staff',         { params: { school_id: currentSchoolId } }),
        api.get('/classes',       { params: { school_id: currentSchoolId } }),
        api.get('/parents',       { params: { school_id: currentSchoolId } }),
        api.get('/admissions',    { params: { school_id: currentSchoolId, status: 'pending' } }),
        api.get('/announcements', { params: { school_id: currentSchoolId } }),
        api.get('/fees/payments', { params: { school_id: currentSchoolId } }),
    ])

      const students = studentsRes.data.data || []
      const staff    = staffRes.data.data    || []
      const payments = paymentsRes.data.data || []

      setStats({
        students:    students.length,
        activeStudents: students.filter(s => s.is_active).length,
        staff:       staff.length,
        activeStaff: staff.filter(s => s.is_active).length,
        classes:     classesRes.data.data?.length    || 0,
        parents:     parentsRes.data.data?.length    || 0,
        pendingAdmissions: admissionsRes.data.data?.length || 0,
        totalFeesPaid: payments.reduce((sum, p) => sum + parseFloat(p.amount || 0), 0),
      })

      // Latest 5 announcements
      const allAnnouncements = announcementsRes.data.data || []
      setAnnouncements(allAnnouncements.slice(0, 5))

      // Latest 5 students
      setRecentStudents(students.slice(-5).reverse())

    } catch (err) {
      console.error('Dashboard load error', err)
    } finally {
      setLoading(false)
    }
  }

  const greeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Good morning'
    if (hour < 17) return 'Good afternoon'
    return 'Good evening'
  }

  const statCards = [
    {
      label:  'Total Students',
      value:  stats?.students     ?? '-',
      sub:    `${stats?.activeStudents ?? 0} active`,
      icon:   MdSchool,
      color:  'bg-blue-50 text-blue-600',
      path:   '/students',
      roles:  ['super_admin','admin','principal','teacher','staff'],
    },
    {
      label:  'Total Staff',
      value:  stats?.staff        ?? '-',
      sub:    `${stats?.activeStaff ?? 0} active`,
      icon:   MdPeople,
      color:  'bg-green-50 text-green-600',
      path:   '/staff',
      roles:  ['super_admin','admin','principal'],
    },
    {
      label:  'Classes',
      value:  stats?.classes      ?? '-',
      sub:    'Active classes',
      icon:   MdClass,
      color:  'bg-purple-50 text-purple-600',
      path:   '/classes',
      roles:  ['super_admin','admin','principal'],
    },
    {
      label:  'Parents',
      value:  stats?.parents      ?? '-',
      sub:    'Registered parents',
      icon:   MdPeople,
      color:  'bg-orange-50 text-orange-600',
      path:   '/parents',
      roles:  ['super_admin','admin','principal'],
    },
    {
      label:  'Pending Admissions',
      value:  stats?.pendingAdmissions ?? '-',
      sub:    'Awaiting review',
      icon:   MdInbox,
      color:  'bg-yellow-50 text-yellow-600',
      path:   '/admissions',
      roles:  ['super_admin','admin','principal'],
    },
    {
      label:  'Total Fees Paid',
      value:  stats?.totalFeesPaid ?? '-',
      sub:    'Generated this month',
      icon:   MdPayment,
      color:  'bg-green-50 text-green-600',
      path:   '/fees/payments',
      roles:  ['super_admin','admin','principal'],
    },
  ]

  const visibleCards = statCards.filter(c => c.roles.includes(user?.role))

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-700"></div>
    </div>
  )

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">
          {greeting()}, {user?.full_name?.split(' ')[0]}!
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          {currentSchool?.name} — {new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
        </p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mb-8">
        {visibleCards.map((card, i) => (
          <div
            key={i}
            onClick={() => navigate(card.path)}
            className="card cursor-pointer hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">{card.label}</p>
                <p className="text-3xl font-bold text-gray-800 mt-1">{card.value}</p>
                <p className="text-xs text-gray-400 mt-1">{card.sub}</p>
              </div>
              <div className={`p-3 rounded-xl ${card.color}`}>
                <card.icon className="text-xl" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Recent Students */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-gray-800">Recent Students</h2>
            <button
              onClick={() => navigate('/students')}
              className="text-xs text-primary-700 hover:underline"
            >
              View all
            </button>
          </div>
          {!recentStudents.length ? (
            <p className="text-sm text-gray-400 text-center py-8">No students yet</p>
          ) : (
            <div className="space-y-3">
              {recentStudents.map(s => (
                <div
                  key={s.id}
                  onClick={() => navigate(`/students/${s.id}`)}
                  className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors"
                >
                  {s.photo_url ? (
                    <img src={`http://localhost:4000${s.photo_url}`} className="w-9 h-9 rounded-full object-cover" />
                  ) : (
                    <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 text-xs font-semibold">
                      {s.first_name[0]}{s.last_name[0]}
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800 truncate">{s.first_name} {s.last_name}</p>
                    <p className="text-xs text-gray-500">{s.class_name} {s.class_arm} — {s.admission_no}</p>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${s.is_active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {s.is_active ? 'Active' : 'Inactive'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Announcements */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-gray-800">Announcements</h2>
            <button
              onClick={() => navigate('/announcements')}
              className="text-xs text-primary-700 hover:underline"
            >
              View all
            </button>
          </div>
          {!announcements.length ? (
            <p className="text-sm text-gray-400 text-center py-8">No announcements yet</p>
          ) : (
            <div className="space-y-3">
              {announcements.map(a => (
                <div key={a.id} className="p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-800 truncate">{a.title}</p>
                      <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">{a.body}</p>
                    </div>
                    <span className="text-xs text-gray-400 flex-shrink-0">
                      {new Date(a.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-xs bg-primary-100 text-primary-700 px-2 py-0.5 rounded-full capitalize">
                      {a.audience}
                    </span>
                    {a.is_public && (
                      <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                        Public
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  )
}