import { NavLink, Link } from 'react-router-dom'
import { navParkDashboard, parkCurrent } from '../../data/mock'

export function ParkSidebar() {
  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r border-white/10 bg-pitpn-surface/95 backdrop-blur-xl">
      <div className="flex h-16 items-center gap-2 border-b border-white/10 px-6">
        <Link to="/park" className="text-lg font-bold tracking-tight text-white truncate">
          {parkCurrent.name}
        </Link>
      </div>
      <p className="px-6 py-2 text-xs text-gray-500">Park Management</p>
      <nav className="space-y-0.5 p-4">
        {navParkDashboard.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/park'}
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
  )
}
