import { Link } from 'react-router-dom'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { stats } from '../../data/mock'

export function DashboardAdmin() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-white">Admin</h2>
        <Link to="/admin-panel"><Button size="sm">Open Admin Control Panel</Button></Link>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <Link to="/admin-panel/users">
          <Card hover className="p-6">
            <h3 className="font-semibold text-white">User management</h3>
            <p className="mt-1 text-sm text-gray-500">Manage roles and permissions</p>
            <Button variant="secondary" size="sm" className="mt-4">Open</Button>
          </Card>
        </Link>
        <Link to="/admin-panel/parks">
          <Card hover className="p-6">
            <h3 className="font-semibold text-white">Tech parks</h3>
            <p className="mt-1 text-sm text-gray-500">Park approvals and management</p>
            <Button variant="secondary" size="sm" className="mt-4">Open</Button>
          </Card>
        </Link>
        <Link to="/admin-panel/analytics">
          <Card hover className="p-6">
            <h3 className="font-semibold text-white">Analytics</h3>
            <p className="mt-1 text-sm text-gray-500">Platform usage and growth</p>
            <Button variant="secondary" size="sm" className="mt-4">Open</Button>
          </Card>
        </Link>
      </div>
      <Card className="p-6">
        <h3 className="font-semibold text-white mb-4">Platform stats</h3>
        <div className="grid gap-4 sm:grid-cols-4">
          {Object.entries(stats).map(([key, value]) => (
            <div key={key} className="rounded-lg border border-white/10 bg-white/5 p-4">
              <p className="text-2xl font-bold text-white">{value}</p>
              <p className="text-xs text-gray-500 capitalize">{key}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
