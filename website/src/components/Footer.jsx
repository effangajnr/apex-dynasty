import { Link } from 'react-router-dom'
import { MdPhone, MdEmail, MdLocationOn } from 'react-icons/md'

const quickLinks = [
  { to: '/',              label: 'Home'          },
  { to: '/about',         label: 'About Us'      },
  { to: '/academics',     label: 'Academics'     },
  { to: '/admissions',    label: 'Apply Now'     },
  { to: '/gallery',       label: 'Gallery'       },
  { to: '/announcements', label: 'Announcements' },
]

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white/70">
      <div className="max-w-[1200px] mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center font-display font-bold text-xl text-white">
                A
              </div>
              <div>
                <div className="text-white font-bold text-sm">Apex Dynasty Schools</div>
                <div className="text-xs">Excellence in Education</div>
              </div>
            </div>
            <p className="text-sm leading-relaxed">
              Providing quality education from nursery through secondary school. Shaping the leaders of tomorrow since 2010.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-5 font-sans">Quick Links</h4>
            <div className="flex flex-col gap-3">
              {quickLinks.map(l => (
                <Link key={l.to} to={l.to}
                  className="text-sm hover:text-accent transition-colors">
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-5 font-sans">Contact Us</h4>
            <div className="flex flex-col gap-4">
              <div className="flex gap-3 text-sm">
                <MdLocationOn className="text-accent flex-shrink-0 mt-0.5" size={18} />
                <span>12 School Road, Lagos, Nigeria</span>
              </div>
              <div className="flex gap-3 text-sm">
                <MdPhone className="text-accent flex-shrink-0" size={18} />
                <span>08012345678 / 08087654321</span>
              </div>
              <div className="flex gap-3 text-sm">
                <MdEmail className="text-accent flex-shrink-0" size={18} />
                <span>info@apexdynasty.edu.ng</span>
              </div>
            </div>
          </div>

          {/* School Hours */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-5 font-sans">School Hours</h4>
            <div className="flex flex-col gap-2 text-sm">
              <div className="flex justify-between">
                <span>Monday — Friday</span>
                <span className="text-white">7:30am — 3:30pm</span>
              </div>
              <div className="flex justify-between">
                <span>Saturday</span>
                <span className="text-white">Closed</span>
              </div>
              <div className="flex justify-between">
                <span>Sunday</span>
                <span className="text-white">Closed</span>
              </div>
              <div className="mt-3 p-3 bg-accent/10 rounded-lg border-l-4 border-accent">
                <p className="text-xs text-accent">📅 2025/2026 First Term in session</p>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-wrap items-center justify-between gap-4 text-xs">
          <span>© {new Date().getFullYear()} Apex Dynasty Schools. All rights reserved.</span>
          <span>Designed with ❤️ for excellence in education</span>
        </div>
      </div>
    </footer>
  )
}