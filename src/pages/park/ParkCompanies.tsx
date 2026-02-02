import { Card } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { parkTenants } from '../../data/mock'

export function ParkCompanies() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-white">Companies Directory</h2>
          <p className="mt-1 text-sm text-gray-500">Registered companies and tenants at this park.</p>
        </div>
        <Button size="sm">Invite company</Button>
      </div>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/10">
                <th className="px-6 py-4 text-xs font-medium uppercase tracking-wider text-gray-500">Company</th>
                <th className="px-6 py-4 text-xs font-medium uppercase tracking-wider text-gray-500">Sector</th>
                <th className="px-6 py-4 text-xs font-medium uppercase tracking-wider text-gray-500">Stage</th>
                <th className="px-6 py-4 text-xs font-medium uppercase tracking-wider text-gray-500">Unit</th>
                <th className="px-6 py-4 text-xs font-medium uppercase tracking-wider text-gray-500">Since</th>
                <th className="px-6 py-4 text-xs font-medium uppercase tracking-wider text-gray-500">Status</th>
                <th className="px-6 py-4 text-xs font-medium uppercase tracking-wider text-gray-500">Actions</th>
              </tr>
            </thead>
            <tbody>
              {parkTenants.map((t) => (
                <tr key={t.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4 font-medium text-white">{t.name}</td>
                  <td className="px-6 py-4"><Badge variant="info">{t.sector}</Badge></td>
                  <td className="px-6 py-4 text-gray-400">{t.stage}</td>
                  <td className="px-6 py-4 text-gray-400">{t.unit}</td>
                  <td className="px-6 py-4 text-gray-400">{t.since}</td>
                  <td className="px-6 py-4"><Badge variant="success">{t.status}</Badge></td>
                  <td className="px-6 py-4">
                    <Button variant="ghost" size="sm">Manage</Button>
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
