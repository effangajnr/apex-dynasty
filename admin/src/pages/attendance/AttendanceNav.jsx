import { NavLink } from 'react-router-dom'

const links = [
  { to: '/attendance/students', label: 'Students' },
  { to: '/attendance/staff',    label: 'Staff'    },
  { to: '/attendance/history',  label: 'History'  },
]

export default function AttendanceNav() {
  return (
    <div className="flex gap-2 mb-6 flex-wrap">
      {links.map(l => (
        <NavLink key={l.to} to={l.to}
          className={({ isActive }) =>
            `px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              isActive
                ? 'bg-primary-700 text-white'
                : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
            }`
          }
        >{l.label}</NavLink>
      ))}
    </div>
  )
}