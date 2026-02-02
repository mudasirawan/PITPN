import { useState, useMemo } from 'react'
import { Card } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { PitchDeckModal } from '../../components/ui/PitchDeckModal'
import { investorOpportunities } from '../../data/mock'

const STATUS_OPTIONS = ['All', 'New', 'Pitch received', 'In review', 'Meeting scheduled']
const SECTOR_OPTIONS = ['All', 'Fintech', 'HealthTech', 'AgriTech', 'EdTech', 'Logistics']

export function InvestorOpportunities() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [sectorFilter, setSectorFilter] = useState('All')
  const [deckFor, setDeckFor] = useState<{ name: string } | null>(null)

  const filtered = useMemo(
    () =>
      investorOpportunities.filter((o) => {
        const matchSearch = !search || o.startup.toLowerCase().includes(search.toLowerCase())
        const matchStatus = statusFilter === 'All' || o.status === statusFilter
        const matchSector = sectorFilter === 'All' || o.sector === sectorFilter
        return matchSearch && matchStatus && matchSector
      }),
    [search, statusFilter, sectorFilter]
  )

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-semibold text-white">Investment opportunities</h2>
        <p className="mt-1 text-sm text-gray-500">Pipeline and deal flow.</p>
      </div>

      {/* Filters and search */}
      <Card className="p-4">
        <div className="flex flex-wrap items-center gap-4">
          <input
            type="search"
            placeholder="Search opportunities..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-gray-100 placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30 w-64"
          />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-gray-200 focus:border-blue-500 focus:outline-none"
          >
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <select
            value={sectorFilter}
            onChange={(e) => setSectorFilter(e.target.value)}
            className="rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-gray-200 focus:border-blue-500 focus:outline-none"
          >
            {SECTOR_OPTIONS.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <span className="text-sm text-gray-500">{filtered.length} results</span>
        </div>
      </Card>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/10">
                <th className="px-6 py-4 text-xs font-medium uppercase tracking-wider text-gray-500">Startup</th>
                <th className="px-6 py-4 text-xs font-medium uppercase tracking-wider text-gray-500">Sector</th>
                <th className="px-6 py-4 text-xs font-medium uppercase tracking-wider text-gray-500">Stage</th>
                <th className="px-6 py-4 text-xs font-medium uppercase tracking-wider text-gray-500">Ask</th>
                <th className="px-6 py-4 text-xs font-medium uppercase tracking-wider text-gray-500">Status</th>
                <th className="px-6 py-4 text-xs font-medium uppercase tracking-wider text-gray-500">Fit</th>
                <th className="px-6 py-4 text-xs font-medium uppercase tracking-wider text-gray-500">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((o) => (
                <tr key={o.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4 font-medium text-white">{o.startup}</td>
                  <td className="px-6 py-4"><Badge variant="info">{o.sector}</Badge></td>
                  <td className="px-6 py-4 text-gray-400">{o.stage}</td>
                  <td className="px-6 py-4 text-gray-400">{o.ask}</td>
                  <td className="px-6 py-4"><Badge variant="warning">{o.status}</Badge></td>
                  <td className="px-6 py-4 text-emerald-400 font-medium">{o.fit}%</td>
                  <td className="px-6 py-4">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setDeckFor({ name: o.startup })}
                    >
                      View deck
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <PitchDeckModal
        open={!!deckFor}
        onClose={() => setDeckFor(null)}
        startupName={deckFor?.name ?? ''}
      />
    </div>
  )
}
