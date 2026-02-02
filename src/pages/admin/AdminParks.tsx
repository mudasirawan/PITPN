import { Card } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { EmptyState } from '../../components/ui/EmptyState'
import { adminParkApprovals } from '../../data/mock'

const pending = adminParkApprovals.filter((p) => p.status === 'pending')
const approved = adminParkApprovals.filter((p) => p.status === 'approved')

export function AdminParks() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-semibold text-white">Tech parks</h2>
        <p className="mt-1 text-sm text-gray-500">Park approvals and management.</p>
      </div>

      <Card className="p-6">
        <h3 className="font-semibold text-white mb-4">Park approvals panel</h3>
        <p className="text-sm text-gray-500 mb-4">{pending.length} pending approval</p>
        {pending.length === 0 ? (
          <EmptyState
            icon="🏛️"
            title="No pending approvals"
            description="All park applications have been reviewed."
            className="py-8"
          />
        ) : (
        <div className="space-y-4">
          {pending.map((p) => (
            <div
              key={p.id}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-4"
            >
              <div>
                <p className="font-medium text-white">{p.name}</p>
                <p className="text-sm text-gray-500">{p.city} · Submitted {p.submitted}</p>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="warning">Pending</Badge>
                <Button variant="primary" size="sm">Approve</Button>
                <Button variant="ghost" size="sm">Reject</Button>
              </div>
            </div>
          ))}
        </div>
        )}
      </Card>

      <Card className="p-6">
        <h3 className="font-semibold text-white mb-4">Approved parks</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 text-gray-500">
                <th className="pb-3 font-medium">Park</th>
                <th className="pb-3 font-medium">City</th>
                <th className="pb-3 font-medium">Submitted</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {approved.map((p) => (
                <tr key={p.id} className="border-b border-white/5">
                  <td className="py-3 font-medium text-white">{p.name}</td>
                  <td className="py-3 text-gray-400">{p.city}</td>
                  <td className="py-3 text-gray-400">{p.submitted}</td>
                  <td className="py-3"><Badge variant="success">Approved</Badge></td>
                  <td className="py-3"><Button variant="ghost" size="sm">Manage</Button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
