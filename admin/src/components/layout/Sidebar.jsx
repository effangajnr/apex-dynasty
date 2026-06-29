import { NavLink } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { MdClose } from 'react-icons/md'
import {
  MdDashboard, MdSchool, MdPeople, MdClass, MdBook,
  MdChecklist, MdAssignment, MdPayment, MdAttachMoney,
  MdFamilyRestroom, MdInbox, MdCampaign, MdPhotoLibrary,
  MdCalendarMonth, MdSettings, MdLock,
} from 'react-icons/md'

const navItems = [
  { path: '/dashboard',           label: 'Dashboard',     icon: MdDashboard,      roles: ['super_admin','admin','principal','teacher','staff'] },
  { path: '/students',            label: 'Students',      icon: MdSchool,         roles: ['super_admin','admin','principal','teacher','staff'] },
  { path: '/staff',               label: 'Staff',         icon: MdPeople,         roles: ['super_admin','admin','principal'] },
  { path: '/classes',             label: 'Classes',       icon: MdClass,          roles: ['super_admin','admin','principal'] },
  { path: '/subjects',            label: 'Subjects',      icon: MdBook,           roles: ['super_admin','admin','principal'] },
  { path: '/parents',             label: 'Parents',       icon: MdFamilyRestroom, roles: ['super_admin','admin','principal'] },
  { path: '/attendance/students', label: 'Attendance',    icon: MdChecklist,      roles: ['super_admin','admin','principal','teacher'] },
  { path: '/results/enter',       label: 'Results',       icon: MdAssignment,     roles: ['super_admin','admin','principal','teacher'] },
  { path: '/fees/categories',     label: 'Fees',          icon: MdPayment,        roles: ['super_admin','admin'] },
  { path: '/salary',              label: 'Salary',        icon: MdAttachMoney,    roles: ['super_admin','admin','principal'] },
  { path: '/admissions',          label: 'Admissions',    icon: MdInbox,          roles: ['super_admin','admin','principal'] },
  { path: '/announcements',       label: 'Announcements', icon: MdCampaign,       roles: ['super_admin','admin','principal','teacher','staff'] },
  { path: '/gallery',             label: 'Gallery',       icon: MdPhotoLibrary,   roles: ['super_admin','admin','principal','teacher','staff'] },
  { path: '/timetable',           label: 'Timetable',     icon: MdCalendarMonth,  roles: ['super_admin','admin','principal','teacher','staff'] },
  { path: '/settings',            label: 'Settings',      icon: MdSettings,       roles: ['super_admin','admin'] },
  { path: '/users',               label: 'Users',         icon: MdLock,           roles: ['super_admin'] },
]

export default function Sidebar({ onClose }) {
  const { user } = useAuth()

  const visible = navItems.filter(item => item.roles.includes(user?.role))

  return (
    <aside className="w-64 bg-primary-900 h-full flex flex-col">
      {/* Logo + close on mobile */}
      <div className="p-6 border-b border-primary-800 flex items-center justify-between">
        <div>
          <h1 className="text-white font-bold text-xl">Apex Dynasty</h1>
          <p className="text-primary-300 text-xs mt-1">School Management</p>
        </div>
        <button
          onClick={onClose}
          className="lg:hidden p-1 text-primary-300 hover:text-white"
        >
          <MdClose className="text-xl" />
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {visible.map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-primary-700 text-white'
                  : 'text-primary-200 hover:bg-primary-800 hover:text-white'
              }`
            }
          >
            <item.icon className="text-xl flex-shrink-0" />
            {item.label}
          </NavLink>
        ))}
      </nav>

      {/* User info */}
      <div className="p-4 border-t border-primary-800">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-primary-600 flex items-center justify-center text-white text-xs font-semibold">
            {user?.full_name?.[0] || 'U'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white text-sm font-medium truncate">{user?.full_name}</p>
            <p className="text-primary-300 text-xs capitalize">{user?.role?.replace('_', ' ')}</p>
          </div>
        </div>
      </div>
    </aside>
  )
}