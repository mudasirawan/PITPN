import { Card } from '../../components/ui/Card'
import { MiniChart, MiniLineChart } from '../../components/ui/MiniChart'
import { adminSystemStats, adminPlatformAnalytics } from '../../data/mock'

export function AdminAnalytics() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-semibold text-white">Platform analytics</h2>
        <p className="mt-1 text-sm text-gray-500">System-wide metrics and charts.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { value: adminSystemStats.users, label: 'Users' },
          { value: adminSystemStats.parks, label: 'Tech parks' },
          { value: adminSystemStats.companies, label: 'Companies' },
          { value: adminSystemStats.pendingApprovals, label: 'Pending approvals' },
        ].map((s) => (
          <Card key={s.label} className="p-5">
            <p className="text-2xl font-bold text-white">{s.value}</p>
            <p className="text-sm text-gray-500">{s.label}</p>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <h3 className="font-semibold text-white mb-4">Signups (6 months)</h3>
          <MiniLineChart data={adminPlatformAnalytics.signupsByMonth} />
        </Card>
        <Card className="p-6">
          <h3 className="font-semibold text-white mb-4">Active users (6 months)</h3>
          <MiniChart data={adminPlatformAnalytics.activeUsersByMonth} barClass="bg-blue-500/60" />
        </Card>
      </div>

      <Card className="p-6">
        <h3 className="font-semibold text-white mb-4">Content by type</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {adminPlatformAnalytics.contentByType.map((item) => (
            <div key={item.name} className="rounded-xl border border-white/10 bg-white/5 p-4">
              <p className="text-2xl font-bold text-white">{item.count}</p>
              <p className="text-sm text-gray-500">{item.name}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
