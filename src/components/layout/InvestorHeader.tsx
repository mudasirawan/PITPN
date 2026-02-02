import { useLocation } from 'react-router-dom'

const pageTitles: Record<string, string> = {
  '/investor': 'Discover Startups',
  '/investor/opportunities': 'Opportunities',
  '/investor/portfolio': 'Portfolio',
  '/investor/analytics': 'Analytics',
}

export function InvestorHeader() {
  const { pathname } = useLocation()
  const title = pageTitles[pathname] ?? 'Investor Dashboard'
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-white/10 bg-pitpn-dark/80 backdrop-blur-xl px-6">
      <h1 className="text-lg font-semibold text-white">{title}</h1>
      <div className="flex items-center gap-3">
        <span className="text-sm text-gray-500">Investor</span>
        <div className="size-9 rounded-full bg-amber-500/30 flex items-center justify-center text-amber-400 text-sm font-medium">
          INV
        </div>
      </div>
    </header>
  )
}
