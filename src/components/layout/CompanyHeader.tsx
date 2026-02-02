import { useLocation } from 'react-router-dom'

const pageTitles: Record<string, string> = {
  '/company': 'Overview',
  '/company/profile': 'Profile Management',
  '/company/projects': 'Projects',
  '/company/collaboration': 'Collaboration Hub',
  '/company/analytics': 'Analytics',
}

type CompanyHeaderProps = { onMenuClick?: () => void }

export function CompanyHeader({ onMenuClick }: CompanyHeaderProps = {} as CompanyHeaderProps) {
  const { pathname } = useLocation()
  const title = pageTitles[pathname] ?? 'Company Dashboard'
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-white/10 bg-pitpn-dark/80 backdrop-blur-xl px-4 sm:px-6">
      <div className="flex items-center gap-3 min-w-0">
        {onMenuClick && (
          <button type="button" onClick={onMenuClick} className="lg:hidden shrink-0 p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors" aria-label="Open menu">
            <svg className="size-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" /></svg>
          </button>
        )}
        <h1 className="text-lg font-semibold text-white truncate">{title}</h1>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-sm text-gray-500">TechVentures PK</span>
        <div className="size-9 rounded-full bg-blue-500/30 flex items-center justify-center text-blue-400 text-sm font-medium">
          TV
        </div>
      </div>
    </header>
  )
}
