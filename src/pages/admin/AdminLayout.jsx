import { NavLink, Outlet } from 'react-router-dom'

const links = [
  { to: '/admin/announcements', label: 'Announcements' },
  { to: '/admin/schedule', label: 'Schedule' },
  { to: '/admin/standings', label: 'Resources' },
]

export default function AdminLayout() {
  const linkClass = ({ isActive }) =>
    `px-3 sm:px-4 py-2 rounded-full text-[15px] font-medium no-underline whitespace-nowrap transition-colors ${
      isActive ? 'bg-ink text-white shadow-sm' : 'text-ink/75 hover:text-ink hover:bg-black/5'
    }`

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-20 px-3 sm:px-6 pt-3">
        <nav className="glass max-w-5xl mx-auto rounded-[28px] sm:rounded-full flex flex-wrap items-center gap-1 p-2">
          <NavLink to="/" className="w-full sm:w-auto px-3 py-2 text-[15px] font-medium text-green hover:text-green-light no-underline whitespace-nowrap transition-colors">
            ← Back to site
          </NavLink>
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={linkClass}>{l.label}</NavLink>
          ))}
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  )
}
