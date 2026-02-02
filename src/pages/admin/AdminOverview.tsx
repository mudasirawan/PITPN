import { Link } from 'react-router-dom'
import { Card } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { adminSystemStats, adminActivityLogs } from '../../data/mock'

export function AdminOverview() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-semibold text-white">System stats</h2>
        <p className="mt-1 text-sm text-gray-500">Platform overview and pending actions.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { value: adminSystemStats.users, label: 'Users', change: adminSystemStats.usersChange, icon: '👤', link: '/admin-panel/users' },
          { value: adminSystemStats.parks, label: 'Tech parks', change: adminSystemStats.parksChange, icon: '🏛️', link: '/admin-panel/parks' },
          { value: adminSystemStats.companies, label: 'Companies', change: adminSystemStats.companiesChange, icon: '🏢', link: '/admin-panel/companies' },
          { value: adminSystemStats.pendingApprovals, label: 'Pending approvals', change: adminSystemStats.pendingChange, icon: '📋', link: '/admin-panel/parks' },
        ].map((stat) => (
          <Card key={stat.label} hover className="p-5">
            <div className="flex items-start justify-between">
              <span className="text-2xl">{stat.icon}</span>
              <Badge variant={stat.label === 'Pending approvals' ? 'warning' : 'success'}>{stat.change}</Badge>
            </div>
            <p className="mt-3 text-2xl font-bold text-white">{stat.value}</p>
            <p className="text-sm text-gray-500">{stat.label}</p>
            <Link to={stat.link}>
              <Button variant="ghost" size="sm" className="mt-3">View</Button>
            </Link>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <h3 className="font-semibold text-white mb-4">Activity logs</h3>
          <ul className="space-y-3">
            {adminActivityLogs.map((log) => (
              <li key={log.id} className="flex items-start gap-3 text-sm py-2 border-b border-white/5 last:border-0">
                <span className="h-2 w-2 mt-1.5 rounded-full bg-red-500 shrink-0" />
                <div className="min-w-0">
                  <span className="text-gray-300">{log.action}</span>
                  <span className="text-gray-500"> — {log.target}</span>
                  <p className="text-xs text-gray-600 mt-0.5">{log.user} · {log.time}</p>
                </div>
              </li>
            ))}
          </ul>
          <Button variant="ghost" size="sm" className="mt-4">View all logs</Button>
        </Card>

        <Card className="p-6">
          <h3 className="font-semibold text-white mb-4">Quick actions</h3>
          <div className="grid gap-2">
            <Link to="/admin-panel/parks"><Button variant="secondary" size="sm" className="w-full justify-start">Review park approvals</Button></Link>
            <Link to="/admin-panel/companies"><Button variant="secondary" size="sm" className="w-full justify-start">Verify companies</Button></Link>
            <Link to="/admin-panel/users"><Button variant="secondary" size="sm" className="w-full justify-start">Manage users</Button></Link>
            <Link to="/admin-panel/analytics"><Button variant="secondary" size="sm" className="w-full justify-start">View analytics</Button></Link>
          </div>
        </Card>
      </div>
    </div>
  )
}
