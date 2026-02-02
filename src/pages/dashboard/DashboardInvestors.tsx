import { Card } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Avatar } from '../../components/ui/Avatar'
import { Tag } from '../../components/ui/Tag'
import { investors } from '../../data/mock'

export function DashboardInvestors() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-white">Investors</h2>
        <Button size="sm">Invite investor</Button>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {investors.map((inv) => (
          <Card key={inv.id} hover className="p-6">
            <div className="flex items-start justify-between gap-3">
              <Avatar initials={inv.initials} size="lg" />
              <Badge variant="success">{inv.portfolio} portfolio</Badge>
            </div>
            <h3 className="mt-4 text-lg font-semibold text-white">{inv.name}</h3>
            <p className="mt-1 text-sm text-gray-500">{inv.type} · {inv.city}</p>
            {inv.tagline && <p className="mt-1 text-xs text-gray-500 line-clamp-2">{inv.tagline}</p>}
            <p className="mt-2 text-sm text-gray-400">Check size: <span className="text-white">{inv.avgCheck}</span></p>
            <div className="mt-4 flex flex-wrap gap-2">
              {inv.focus.map((f) => (
                <Tag key={f} variant="outline">{f}</Tag>
              ))}
            </div>
            <Button variant="secondary" size="sm" className="mt-6 w-full">View profile</Button>
          </Card>
        ))}
      </div>
    </div>
  )
}
