import { NavLink } from 'react-router-dom'

const links = [
  { to: '/fees/categories',  label: 'Categories'     },
  { to: '/fees/structures',  label: 'Fee Structures'  },
  { to: '/fees/assignments', label: 'Assignments'     },
  { to: '/fees/payments',    label: 'Payments'        },
]

export default function FeesNav() {
  return (
    <div className="flex gap-2 mb-6 flex-wrap">
      {links.map(l => (
        <NavLink
          key={l.to}
          to={l.to}
          className={({ isActive }) =>
            `px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              isActive
                ? 'bg-primary-700 text-white'
                : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
            }`
          }
        >
          {l.label}
        </NavLink>
      ))}
    </div>
  )
}