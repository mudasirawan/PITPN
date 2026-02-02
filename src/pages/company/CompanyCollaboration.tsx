import { Card } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { companyActivity, partnershipRequests } from '../../data/mock'

export function CompanyCollaboration() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-semibold text-white">Collaboration Hub</h2>
        <p className="mt-1 text-sm text-gray-500">Partnership requests and activity.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <h3 className="font-semibold text-white mb-4">Partnership requests</h3>
          <ul className="space-y-4">
            {partnershipRequests.map((r) => (
              <li key={r.id} className="rounded-xl border border-white/10 bg-white/5 p-4">
                <div className="flex items-start justify-between">
                  <p className="font-medium text-white">{r.from}</p>
                  <Badge variant={r.status === 'accepted' ? 'success' : 'warning'}>{r.status}</Badge>
                </div>
                <p className="text-sm text-gray-500 mt-1">{r.type}</p>
                <p className="text-sm text-gray-400 mt-2">{r.message}</p>
                <p className="text-xs text-gray-500 mt-2">{r.time}</p>
                {r.status === 'pending' && (
                  <div className="mt-4 flex gap-2">
                    <Button variant="primary" size="sm">Accept</Button>
                    <Button variant="ghost" size="sm">Decline</Button>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </Card>

        <Card className="p-6">
          <h3 className="font-semibold text-white mb-4">Recent activity</h3>
          <ul className="space-y-3">
            {companyActivity.map((a) => (
              <li key={a.id} className="flex items-start gap-3 text-sm py-2 border-b border-white/5 last:border-0">
                <span className="h-2 w-2 mt-1.5 rounded-full bg-blue-500 shrink-0" />
                <div>
                  <span className="text-gray-400">{a.text}</span>
                  <span className="text-gray-500 ml-2">{a.time}</span>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <Card className="p-6">
        <h3 className="font-semibold text-white mb-4">Send partnership request</h3>
        <p className="text-sm text-gray-500 mb-4">Request collaboration with another company or park on PITPN.</p>
        <div className="flex flex-wrap gap-3">
          <input
            type="text"
            placeholder="Search company or park..."
            className="rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-gray-100 placeholder-gray-500 focus:border-blue-500 focus:outline-none w-64"
          />
          <Button variant="primary" size="md">Search</Button>
        </div>
      </Card>
    </div>
  )
}
