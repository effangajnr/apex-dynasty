import { useState, useRef, useEffect } from 'react'
import { useNavigate }   from 'react-router-dom'
import { useAuth }       from '../../context/AuthContext'
import { useSchool }     from '../../context/SchoolContext'
import { MdMenu, MdKeyboardArrowDown, MdLogout, MdPerson } from 'react-icons/md'

export default function Topbar({ onMenuClick }) {
  const { user, logout }                          = useAuth()
  const { schools, currentSchoolId, changeSchool } = useSchool()
  const navigate                                  = useNavigate()
  const [userMenu, setUserMenu]                   = useState(false)
  const menuRef                                   = useRef()

  // Only super_admin and admin can switch schools
  const canSwitchSchool = ['super_admin', 'admin'].includes(user?.role)

  const currentSchool = schools.find(s => String(s.id) === String(currentSchoolId))

  useEffect(() => {
    const handleClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setUserMenu(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 lg:px-6 flex-shrink-0">

      {/* Left — hamburger + school name */}
      <div className="flex items-center gap-4">
        {/* Hamburger — mobile only */}
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 text-gray-500 hover:bg-gray-100 rounded-lg"
        >
          <MdMenu className="text-xl" />
        </button>

        {/* School switcher or label */}
        {canSwitchSchool && schools.length > 1 ? (
          <select
            value={currentSchoolId}
            onChange={e => changeSchool(Number(e.target.value))}
            className="text-sm font-medium text-gray-700 bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            {schools.map(s => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>
        ) : (
          <span className="text-sm font-semibold text-gray-700">
            {currentSchool?.name || 'Apex Dynasty'}
          </span>
        )}
      </div>

      {/* Right — user menu */}
      <div className="relative" ref={menuRef}>
        <button
          onClick={() => setUserMenu(prev => !prev)}
          className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <div className="w-8 h-8 rounded-full bg-primary-700 flex items-center justify-center text-white text-xs font-semibold">
            {user?.full_name?.[0] || 'U'}
          </div>
          <div className="hidden md:block text-left">
            <p className="text-sm font-medium text-gray-800 leading-none">{user?.full_name}</p>
            <p className="text-xs text-gray-500 mt-0.5 capitalize">{user?.role?.replace('_', ' ')}</p>
          </div>
          <MdKeyboardArrowDown className={`text-gray-400 transition-transform ${userMenu ? 'rotate-180' : ''}`} />
        </button>

        {/* Dropdown */}
        {userMenu && (
          <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-1 z-50">
            <div className="px-4 py-2 border-b border-gray-100">
              <p className="text-xs font-medium text-gray-800 truncate">{user?.full_name}</p>
              <p className="text-xs text-gray-500 capitalize">{user?.role?.replace('_', ' ')}</p>
            </div>
            <button
              onClick={() => { setUserMenu(false); navigate('/profile') }}
              className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
            >
              <MdPerson className="text-gray-400" /> My Profile
            </button>
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50"
            >
              <MdLogout className="text-red-400" /> Logout
            </button>
          </div>
        )}
      </div>
    </header>
  )
}