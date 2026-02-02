import { NavLink } from 'react-router-dom'
import { SITE_SHORT, navPublic, navDashboard, navPublicGroups, navDashboardGroups } from '../../data/mock'

type SidebarProps = {
  variant: 'public' | 'dashboard'
  mobileOpen?: boolean
  onClose?: () => void
}

export function Sidebar({ variant, mobileOpen = false, onClose }: SidebarProps) {
  const useGroups = true
  const groups = variant === 'public' ? navPublicGroups : navDashboardGroups
  const flatNav = variant === 'public' ? navPublic : navDashboard

  const navContent = useGroups ? (
    <div className="space-y-6 py-4">
      {groups.map((group) => (
        <div key={group.label}>
          <p className="px-3 mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
            {group.label}
          </p>
          <nav className="space-y-0.5" aria-label={group.label}>
            {group.items.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/' || item.to === '/dashboard'}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors link-hover ${
                    isActive ? 'bg-blue-500/20 text-blue-400' : 'text-gray-400 hover:bg-white/5 hover:text-gray-200'
                  }`
                }
              >
                {item.icon && <span>{item.icon}</span>}
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      ))}
    </div>
  ) : (
    <nav className="space-y-0.5 p-4">
      {flatNav.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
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
  )

  return (
    <>
      {/* Mobile overlay */}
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
          <span className="text-xl font-bold tracking-tight text-white">PITPN</span>
          <span className="text-xs text-gray-500 hidden sm:inline">Pakistan</span>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="lg:hidden p-2 rounded-lg text-gray-500 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Close menu"
            >
              ✕
            </button>
          )}
        </div>
        <div className="px-4 overflow-y-auto h-[calc(100vh-8rem)]">
          {navContent}
        </div>
        <div className="absolute bottom-0 left-0 right-0 border-t border-white/10 p-4">
          <p className="text-xs text-gray-500">© {new Date().getFullYear()} {SITE_SHORT}</p>
        </div>
      </aside>
    </>
  )
}
