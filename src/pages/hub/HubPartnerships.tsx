import { Card } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { hubPartnershipRequests } from '../../data/mock'

export function HubPartnerships() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-white">Partnership requests</h2>
          <p className="mt-1 text-sm text-gray-500">Manage incoming and outgoing partnership requests.</p>
        </div>
        <Button size="sm">New request</Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {hubPartnershipRequests.map((r) => (
          <Card key={r.id} hover className="p-6">
            <div className="flex items-start justify-between">
              <h3 className="font-semibold text-white">{r.from}</h3>
              <Badge
                variant={
                  r.status === 'accepted' ? 'success' : r.status === 'declined' ? 'default' : 'warning'
                }
              >
                {r.status}
              </Badge>
            </div>
            <p className="text-sm text-gray-500 mt-1">{r.type}</p>
            <p className="text-sm text-gray-400 mt-2">{r.message}</p>
            <p className="text-xs text-gray-600 mt-2">{r.time}</p>
            {r.status === 'pending' && (
              <div className="mt-4 flex gap-2">
                <Button variant="primary" size="sm">Accept</Button>
                <Button variant="ghost" size="sm">Decline</Button>
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  )
}
