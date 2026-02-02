import { Card } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { EmptyState } from '../../components/ui/EmptyState'
import { adminCompanyVerification } from '../../data/mock'

const pending = adminCompanyVerification.filter((c) => c.status === 'pending')
const verified = adminCompanyVerification.filter((c) => c.status === 'verified')

export function AdminCompanies() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-semibold text-white">Companies</h2>
        <p className="mt-1 text-sm text-gray-500">Company verification and management.</p>
      </div>

      <Card className="p-6">
        <h3 className="font-semibold text-white mb-4">Company verification UI</h3>
        <p className="text-sm text-gray-500 mb-4">{pending.length} pending verification</p>
        {pending.length === 0 ? (
          <EmptyState
            icon="🏢"
            title="No pending verifications"
            description="All company applications have been reviewed."
            className="py-8"
          />
        ) : (
        <div className="space-y-4">
          {pending.map((c) => (
            <div
              key={c.id}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-4"
            >
              <div>
                <p className="font-medium text-white">{c.name}</p>
                <p className="text-sm text-gray-500">{c.sector} · {c.park} · Submitted {c.submitted}</p>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="warning">Pending</Badge>
                <Button variant="primary" size="sm">Verify</Button>
                <Button variant="ghost" size="sm">Reject</Button>
              </div>
            </div>
          ))}
        </div>
        )}
      </Card>

      <Card className="p-6">
        <h3 className="font-semibold text-white mb-4">Verified companies</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 text-gray-500">
                <th className="pb-3 font-medium">Company</th>
                <th className="pb-3 font-medium">Sector</th>
                <th className="pb-3 font-medium">Park</th>
                <th className="pb-3 font-medium">Submitted</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {verified.map((c) => (
                <tr key={c.id} className="border-b border-white/5">
                  <td className="py-3 font-medium text-white">{c.name}</td>
                  <td className="py-3 text-gray-400">{c.sector}</td>
                  <td className="py-3 text-gray-400">{c.park}</td>
                  <td className="py-3 text-gray-400">{c.submitted}</td>
                  <td className="py-3"><Badge variant="success">Verified</Badge></td>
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
