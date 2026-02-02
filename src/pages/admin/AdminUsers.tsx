import { Card } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { adminUsers } from '../../data/mock'

export function AdminUsers() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-white">User management</h2>
          <p className="mt-1 text-sm text-gray-500">Platform users and roles.</p>
        </div>
        <Button size="sm">Invite user</Button>
      </div>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/10">
                <th className="px-6 py-4 text-xs font-medium uppercase tracking-wider text-gray-500">User</th>
                <th className="px-6 py-4 text-xs font-medium uppercase tracking-wider text-gray-500">Email</th>
                <th className="px-6 py-4 text-xs font-medium uppercase tracking-wider text-gray-500">Role</th>
                <th className="px-6 py-4 text-xs font-medium uppercase tracking-wider text-gray-500">Status</th>
                <th className="px-6 py-4 text-xs font-medium uppercase tracking-wider text-gray-500">Last active</th>
                <th className="px-6 py-4 text-xs font-medium uppercase tracking-wider text-gray-500">Actions</th>
              </tr>
            </thead>
            <tbody>
              {adminUsers.map((u) => (
                <tr key={u.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4 font-medium text-white">{u.name}</td>
                  <td className="px-6 py-4 text-gray-400">{u.email}</td>
                  <td className="px-6 py-4"><Badge variant="info">{u.role}</Badge></td>
                  <td className="px-6 py-4">
                    <Badge variant={u.status === 'Active' ? 'success' : 'warning'}>{u.status}</Badge>
                  </td>
                  <td className="px-6 py-4 text-gray-400">{u.lastActive}</td>
                  <td className="px-6 py-4">
                    <Button variant="ghost" size="sm">Edit</Button>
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
