import { NavLink, Link } from 'react-router-dom'
import { navCompanyDashboard, companyProfile } from '../../data/mock'

type CompanySidebarProps = {
  mobileOpen?: boolean
  onClose?: () => void
}

export function CompanySidebar({ mobileOpen = false, onClose }: CompanySidebarProps) {
  return (
    <>
      <div
        className="fixed inset-0 z-30 bg-black/50 backdrop-blur-sm lg:hidden"
        aria-hidden
        style={{ opacity: mobileOpen ? 1 : 0, pointerEvents: mobileOpen ? 'auto' : 'none' }}
        onClick={onClose}
      />
      <aside
        className={`
          fixed left-0 top-0 z-40 h-screen w-64 border-r border-white/10 bg-pitpn-surface/98 backdrop-blur-xl
          transform transition-transform duration-200 ease-out
          lg:translate-x-0
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        <div className="flex h-16 items-center justify-between border-b border-white/10 px-6">
          <Link to="/company" className="text-lg font-bold tracking-tight text-white truncate">
            {companyProfile.name}
          </Link>
          {onClose && (
            <button type="button" onClick={onClose} className="lg:hidden p-2 rounded-lg text-gray-500 hover:text-white hover:bg-white/10" aria-label="Close menu">✕</button>
          )}
        </div>
      <p className="px-6 py-2 text-xs text-gray-500">Company Dashboard</p>
      <nav className="space-y-0.5 p-4">
        {navCompanyDashboard.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/company'}
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive ? 'bg-blue-500/20 text-blue-400' : 'text-gray-400 hover:bg-white/5 hover:text-gray-200'
              }`
            }
          >
            {item.icon && <span>{item.icon}</span>}
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="absolute bottom-0 left-0 right-0 border-t border-white/10 p-4">
        <Link to="/dashboard" className="text-xs text-gray-500 hover:text-gray-400">
          ← Back to PITPN
        </Link>
      </div>
      </aside>
    </>
  )
}
