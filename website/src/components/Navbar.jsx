import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { MdMenu, MdClose, MdPhone, MdEmail } from 'react-icons/md'

const links = [
  { to: '/',              label: 'Home'          },
  { to: '/about',         label: 'About Us'      },
  { to: '/academics',     label: 'Academics'     },
  { to: '/admissions',    label: 'Admissions'    },
  { to: '/gallery',       label: 'Gallery'       },
  { to: '/announcements', label: 'Announcements' },
  { to: '/contact',       label: 'Contact'       },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50">

      {/* ── Top bar ── */}
      <div className="bg-primary border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-6 flex items-center justify-between h-10">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-white/70 text-xs">
              <MdPhone size={13} className="text-accent" />
              <span>08012345678 / 08087654321</span>
            </div>
            <div className="hidden md:flex items-center gap-2 text-white/70 text-xs">
              <MdEmail size={13} className="text-accent" />
              <span>info@apexdynasty.edu.ng</span>
            </div>
          </div>
          <div className="text-white/70 text-xs hidden md:block">
            📅 2025/2026 First Term — In Session
          </div>
        </div>
      </div>

      {/* ── Main navbar ── */}
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-[1200px] mx-auto px-6 flex items-center justify-between h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <img src="/logo1.png" alt="Apex Dynasty Schools" className="w-10 h-10 object-contain" />
            <div>
              <div className="text-primary font-bold text-sm leading-tight font-sans">Apex Dynasty</div>
              <div className="text-gray-400 text-xs">Schools</div>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center">
            {links.map(l => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) =>
                  `relative px-4 h-16 flex items-center text-sm font-medium transition-all border-b-2 ${
                    isActive
                      ? 'text-primary border-accent'
                      : 'text-gray-600 border-transparent hover:text-primary hover:border-accent/50'
                  }`
                }
              >{l.label}</NavLink>
            ))}
          </div>

          {/* Hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden text-primary p-1"
          >
            {open ? <MdClose size={26} /> : <MdMenu size={26} />}
          </button>
        </div>
      </div>

      {/* ── Mobile Menu ── */}
      {open && (
        <div className="lg:hidden bg-white border-b border-gray-200 shadow-md">
          <div className="max-w-[1200px] mx-auto px-6 py-3 flex flex-col">
            {links.map(l => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `px-4 py-3 text-sm font-medium border-l-2 transition-all ${
                    isActive
                      ? 'text-primary border-accent bg-primary/5'
                      : 'text-gray-600 border-transparent hover:text-primary hover:border-accent/50 hover:bg-gray-50'
                  }`
                }
              >{l.label}</NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}