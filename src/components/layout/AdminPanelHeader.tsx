import { useLocation } from 'react-router-dom'

const pageTitles: Record<string, string> = {
  '/admin-panel': 'Admin Overview',
  '/admin-panel/users': 'Users',
  '/admin-panel/parks': 'Tech Parks',
  '/admin-panel/companies': 'Companies',
  '/admin-panel/analytics': 'Analytics',
  '/admin-panel/settings': 'Settings',
}

export function AdminPanelHeader() {
  const { pathname } = useLocation()
  const title = pageTitles[pathname] ?? 'Admin Control Panel'
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-white/10 bg-pitpn-dark/80 backdrop-blur-xl px-6">
      <h1 className="text-lg font-semibold text-white">{title}</h1>
      <div className="flex items-center gap-3">
        <span className="text-xs rounded-full bg-red-500/20 text-red-400 px-2.5 py-1 font-medium">Admin</span>
        <div className="size-9 rounded-full bg-red-500/30 flex items-center justify-center text-red-400 text-sm font-medium">
          AD
        </div>
      </div>
    </header>
  )
}
