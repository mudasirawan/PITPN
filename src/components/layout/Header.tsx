import { Link } from 'react-router-dom'
import { Button } from '../ui/Button'
import { Breadcrumbs } from '../ui/Breadcrumbs'
import { getBreadcrumbs } from '../../lib/breadcrumbs'
import { useLocation } from 'react-router-dom'

type HeaderProps = {
  title?: string
  showAuth?: boolean
  onMenuClick?: () => void
  showBreadcrumbs?: boolean
}

export function Header({ title, showAuth = true, onMenuClick, showBreadcrumbs = true }: HeaderProps) {
  const location = useLocation()
  const breadcrumbs = showBreadcrumbs ? getBreadcrumbs(location.pathname) : []

  return (
    <header className="sticky top-0 z-20 flex flex-col border-b border-white/10 bg-pitpn-dark/90 backdrop-blur-xl">
      <div className="flex h-16 items-center justify-between px-4 sm:px-6 gap-4">
        <div className="flex items-center gap-3 min-w-0">
          {onMenuClick && (
            <button
              type="button"
              onClick={onMenuClick}
              className="lg:hidden shrink-0 p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Open menu"
            >
              <svg className="size-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              </svg>
            </button>
          )}
          <h1 className="text-lg font-semibold text-white truncate">{title ?? 'PITPN'}</h1>
        </div>
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {!showAuth && (
            <Link to="/" className="link-hover">
              <Button variant="ghost" size="sm" className="gap-1.5">
                <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
                </svg>
                Home
              </Button>
            </Link>
          )}
          {showAuth && (
            <>
              <Link to="/login" className="link-hover"><Button variant="ghost" size="sm">Log in</Button></Link>
              <Link to="/register" className="link-hover"><Button variant="primary" size="sm">Join PITPN</Button></Link>
            </>
          )}
          <Link to="/dashboard" className="text-sm text-gray-400 link-hover hidden sm:inline">Dashboard</Link>
        </div>
      </div>
      {breadcrumbs.length > 1 && (
        <div className="px-4 sm:px-6 pb-3">
          <Breadcrumbs items={breadcrumbs} />
        </div>
      )}
    </header>
  )
}
