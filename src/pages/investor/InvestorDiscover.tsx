import { useState, useMemo } from 'react'
import { Card } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Avatar } from '../../components/ui/Avatar'
import { Tag } from '../../components/ui/Tag'
import { PitchDeckModal } from '../../components/ui/PitchDeckModal'
import { investorStartups, sectorIcons } from '../../data/mock'

const SECTORS = ['All', 'Fintech', 'EdTech', 'AgriTech', 'HealthTech', 'Logistics', 'Retail']
const STAGES = ['All', 'Seed', 'Early', 'Growth']

export function InvestorDiscover() {
  const [search, setSearch] = useState('')
  const [sector, setSector] = useState('All')
  const [stage, setStage] = useState('All')
  const [deckFor, setDeckFor] = useState<{ name: string; slides: number } | null>(null)

  const filtered = useMemo(
    () =>
      investorStartups.filter((s) => {
        const matchSearch = !search || s.name.toLowerCase().includes(search.toLowerCase())
        const matchSector = sector === 'All' || s.sector === sector
        const matchStage = stage === 'All' || s.stage === stage
        return matchSearch && matchSector && matchStage
      }),
    [search, sector, stage]
  )

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-semibold text-white">Discover Startups</h2>
        <p className="mt-1 text-sm text-gray-500">Browse and filter startups across the PITPN network.</p>
      </div>

      {/* Filters and search */}
      <Card className="p-4">
        <div className="flex flex-wrap items-center gap-4">
          <input
            type="search"
            placeholder="Search startups..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-gray-100 placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30 w-64"
          />
          <select
            value={sector}
            onChange={(e) => setSector(e.target.value)}
            className="rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-gray-200 focus:border-blue-500 focus:outline-none"
          >
            {SECTORS.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <select
            value={stage}
            onChange={(e) => setStage(e.target.value)}
            className="rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-gray-200 focus:border-blue-500 focus:outline-none"
          >
            {STAGES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <span className="text-sm text-gray-500">{filtered.length} results</span>
        </div>
      </Card>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((s) => (
          <Card key={s.id} hover className="p-6 flex flex-col">
            <div className="flex items-start justify-between gap-3">
              <Avatar initials={s.initials} size="lg" />
              <div className="flex flex-wrap gap-1.5 justify-end">
                <Badge variant="info">{sectorIcons[s.sector] ? <span className="mr-1">{sectorIcons[s.sector]}</span> : null}{s.sector}</Badge>
                <Badge variant="success">{s.stage}</Badge>
              </div>
            </div>
            <h3 className="mt-4 text-lg font-semibold text-white">{s.name}</h3>
            <p className="text-sm text-gray-500 mt-1">{s.park} · {s.city}</p>
            {s.tagline && <p className="text-sm text-gray-400 mt-2 line-clamp-2">{s.tagline}</p>}
            {s.metric != null && s.metricLabel && (
              <p className="text-sm text-gray-400 mt-2"><span className="text-white font-medium">{s.metric}</span> {s.metricLabel}</p>
            )}
            <p className="text-sm text-gray-400 mt-2">Raising: <span className="text-white font-medium">{s.ask}</span></p>
            <div className="mt-4 flex flex-wrap gap-2">
              {s.tags?.map((t) => <Tag key={t} variant="outline" className="text-xs">{t}</Tag>)}
            </div>
            <div className="mt-6 flex gap-2">
              <Button
                variant="primary"
                size="sm"
                onClick={() => setDeckFor({ name: s.name, slides: s.deckSlides })}
              >
                View deck
              </Button>
              <Button variant="ghost" size="sm">Profile</Button>
            </div>
          </Card>
        ))}
      </div>

      <PitchDeckModal
        open={!!deckFor}
        onClose={() => setDeckFor(null)}
        startupName={deckFor?.name ?? ''}
        slideCount={deckFor?.slides}
      />
    </div>
  )
}
