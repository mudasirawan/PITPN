import { Card } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { EmptyState } from '../components/ui/EmptyState'
import { Avatar } from '../components/ui/Avatar'
import { Tag } from '../components/ui/Tag'
import { companies, parks, sectorIcons } from '../data/mock'

export function Companies() {
  const getParkName = (parkId: string) => parks.find((p) => p.id === parkId)?.name ?? '—'

  if (companies.length === 0) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-white">Companies & Startups</h1>
          <p className="mt-2 text-gray-400">Innovation-driven companies across the PITPN network</p>
        </div>
        <EmptyState
          icon="🏢"
          title="No companies yet"
          description="Companies in the PITPN network will appear here. Join as a company or check back later."
          action={<Button size="sm">Browse parks</Button>}
        />
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white">Companies & Startups</h1>
        <p className="mt-2 text-gray-400">Innovation-driven companies across the PITPN network</p>
      </div>
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/10">
                <th className="px-6 py-4 text-xs font-medium uppercase tracking-wider text-gray-500">Company</th>
                <th className="px-6 py-4 text-xs font-medium uppercase tracking-wider text-gray-500">Park</th>
                <th className="px-6 py-4 text-xs font-medium uppercase tracking-wider text-gray-500">City</th>
                <th className="px-6 py-4 text-xs font-medium uppercase tracking-wider text-gray-500">Sector</th>
                <th className="px-6 py-4 text-xs font-medium uppercase tracking-wider text-gray-500">Stage</th>
                <th className="px-6 py-4 text-xs font-medium uppercase tracking-wider text-gray-500">Funding</th>
                <th className="px-6 py-4 text-xs font-medium uppercase tracking-wider text-gray-500"></th>
              </tr>
            </thead>
            <tbody>
              {companies.map((c) => (
                <tr key={c.id} className="border-b border-white/5 hover-row transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar initials={c.initials} size="md" />
                      <div>
                        <span className="font-medium text-white">{c.name}</span>
                        {c.tagline && <p className="text-xs text-gray-500 mt-0.5 line-clamp-1">{c.tagline}</p>}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-400">{getParkName(c.parkId)}</td>
                  <td className="px-6 py-4 text-gray-400">{c.city ?? '—'}</td>
                  <td className="px-6 py-4">
                    <Badge variant="info">
                      {sectorIcons[c.sector] && <span className="mr-1">{sectorIcons[c.sector]}</span>}
                      {c.sector}
                    </Badge>
                  </td>
                  <td className="px-6 py-4"><Badge variant="success">{c.stage}</Badge></td>
                  <td className="px-6 py-4 text-gray-400">{c.funding}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {c.tags?.slice(0, 2).map((t) => <Tag key={t} variant="outline" className="text-xs">{t}</Tag>)}
                      <Button variant="ghost" size="sm">View</Button>
                    </div>
                  </td>
                </tr>
              ))}
              </tbody>
            </table>
          </div>
        </Card>
    </div>
  )
}
