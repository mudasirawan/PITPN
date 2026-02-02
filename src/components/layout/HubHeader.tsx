import { useLocation } from 'react-router-dom'

const pageTitles: Record<string, string> = {
  '/hub': 'Messages',
  '/hub/projects': 'Projects',
  '/hub/partnerships': 'Partnerships',
  '/hub/events': 'Events',
  '/hub/discussions': 'Discussions',
}

export function HubHeader() {
  const { pathname } = useLocation()
  const title = pageTitles[pathname] ?? 'Collaboration Hub'
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-white/10 bg-pitpn-dark/80 backdrop-blur-xl px-6">
      <h1 className="text-lg font-semibold text-white">{title}</h1>
      <div className="flex items-center gap-3">
        <span className="text-sm text-gray-500">Collaboration Hub</span>
      </div>
    </header>
  )
}
