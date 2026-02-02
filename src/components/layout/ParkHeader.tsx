import { useLocation } from 'react-router-dom'

const pageTitles: Record<string, string> = {
  '/park': 'Park Overview',
  '/park/companies': 'Companies Directory',
  '/park/map': 'Map View',
  '/park/opportunities': 'Opportunities',
  '/park/reports': 'Reports',
}

export function ParkHeader() {
  const { pathname } = useLocation()
  const title = pageTitles[pathname] ?? 'Park Management'
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-white/10 bg-pitpn-dark/80 backdrop-blur-xl px-6">
      <h1 className="text-lg font-semibold text-white">{title}</h1>
      <div className="flex items-center gap-3">
        <span className="text-sm text-gray-500">NSTP · Islamabad</span>
        <div className="size-9 rounded-full bg-emerald-500/30 flex items-center justify-center text-emerald-400 text-sm font-medium">
          NP
        </div>
      </div>
    </header>
  )
}
