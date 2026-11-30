import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import logo from '../assets/rm_logo.png'

const links = [
  { to: '/', label: 'Announcements', end: true },
  { to: '/schedule', label: 'Schedule' },
  { to: '/standings', label: 'Resources' },
]

export default function SiteNav() {
  const [open, setOpen] = useState(false)

  const linkClass = ({ isActive }) =>
    `px-4 py-2 rounded-full text-[15px] font-medium no-underline transition-colors ${
      isActive ? 'bg-green text-white shadow-sm' : 'text-ink/75 hover:text-ink hover:bg-black/5'
    }`

  const mobileLinkClass = ({ isActive }) =>
    `block px-4 py-3.5 rounded-2xl text-[17px] font-medium no-underline transition-colors ${
      isActive ? 'bg-green/10 text-green' : 'text-ink hover:bg-black/5'
    }`

  return (
    <header className="sticky top-0 z-20 px-3 sm:px-6 pt-3">
      <nav className={`glass max-w-5xl mx-auto ${open ? 'rounded-[28px]' : 'rounded-full'}`}>
        <div className="flex items-center gap-3 h-16 pl-3 pr-2 sm:pl-4">
          <a href="https://www.ranchomariagolf.com/" className="shrink-0">
            <img src={logo} alt="Rancho Maria Golf Course" className="h-9 w-auto" />
          </a>
          <NavLink to="/" className="font-semibold text-green no-underline whitespace-nowrap">
            <span className="xs:hidden">RMMC</span>
            <span className="hidden xs:inline">Rancho Maria Men's Club</span>
          </NavLink>

          <div className="hidden md:flex items-center gap-1 ml-auto">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>{l.label}</NavLink>
            ))}
            <NavLink to="/admin/login" className="px-3 py-2 text-sm text-ink/40 hover:text-ink/70 no-underline transition-colors">
              Admin
            </NavLink>
          </div>

          <button
            className="md:hidden ml-auto w-11 h-11 flex items-center justify-center rounded-full text-ink/70 hover:bg-black/5 cursor-pointer"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              {open
                ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
              }
            </svg>
          </button>
        </div>

        {open && (
          <div className="md:hidden px-2 pb-2">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end} className={mobileLinkClass} onClick={() => setOpen(false)}>
                {l.label}
              </NavLink>
            ))}
            <NavLink to="/admin/login" className="block px-4 py-3 text-[15px] text-ink/40 no-underline" onClick={() => setOpen(false)}>
              Admin
            </NavLink>
          </div>
        )}
      </nav>
    </header>
  )
}
