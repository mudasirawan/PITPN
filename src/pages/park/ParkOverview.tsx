import { Link } from 'react-router-dom'
import { Card } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { MiniChart, MiniLineChart } from '../../components/ui/MiniChart'
import {
  parkCurrent,
  parkMetrics,
  parkActivity,
  parkTenants,
  parkReportsData,
} from '../../data/mock'

export function ParkOverview() {
  return (
    <div className="space-y-8">
      {/* Metrics cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { value: parkMetrics.tenants, label: 'Registered companies', change: parkMetrics.tenantsChange, icon: '🏢' },
          { value: `${parkMetrics.occupancy}%`, label: 'Occupancy', change: parkMetrics.occupancyChange, icon: '📊' },
          { value: parkMetrics.applications, label: 'Pending applications', change: parkMetrics.applicationsChange, icon: '📝' },
          { value: parkMetrics.opportunities, label: 'Active opportunities', change: parkMetrics.opportunitiesChange, icon: '📋' },
        ].map((stat) => (
          <Card key={stat.label} hover className="p-5">
            <div className="flex items-start justify-between">
              <span className="text-2xl">{stat.icon}</span>
              <Badge variant="success">{stat.change}</Badge>
            </div>
            <p className="mt-3 text-2xl font-bold text-white">{stat.value}</p>
            <p className="text-sm text-gray-500">{stat.label}</p>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Tenant management table */}
        <div className="lg:col-span-2">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-white">Tenant management</h3>
              <Link to="/park/companies"><Button variant="ghost" size="sm">View all</Button></Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-gray-500">
                    <th className="pb-3 font-medium">Company</th>
                    <th className="pb-3 font-medium">Sector</th>
                    <th className="pb-3 font-medium">Unit</th>
                    <th className="pb-3 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {parkTenants.slice(0, 4).map((t) => (
                    <tr key={t.id} className="border-b border-white/5">
                      <td className="py-3 font-medium text-white">{t.name}</td>
                      <td className="py-3 text-gray-400">{t.sector}</td>
                      <td className="py-3 text-gray-400">{t.unit}</td>
                      <td className="py-3"><Badge variant="success">{t.status}</Badge></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        {/* Activity feed */}
        <Card className="p-6">
          <h3 className="font-semibold text-white mb-4">Recent activity</h3>
          <ul className="space-y-3">
            {parkActivity.map((a) => (
              <li key={a.id} className="flex items-start gap-3 text-sm">
                <span className="h-2 w-2 mt-1.5 rounded-full bg-emerald-500 shrink-0" />
                <span className="text-gray-400">{a.text}</span>
                <span className="text-gray-500 shrink-0">{a.time}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Mini charts */}
        <Card className="p-6">
          <h3 className="font-semibold text-white mb-4">Tenants (6 months)</h3>
          <MiniLineChart data={parkReportsData.tenantsByMonth} />
        </Card>
        <Card className="p-6">
          <h3 className="font-semibold text-white mb-4">Occupancy trend</h3>
          <MiniChart data={parkReportsData.occupancyByMonth} barClass="bg-emerald-500/60" />
        </Card>
      </div>

      {/* Park info card */}
      <Card className="p-6">
        <h3 className="font-semibold text-white mb-4">Park details</h3>
        <div className="flex flex-wrap gap-4 text-sm">
          <div><span className="text-gray-500">Address</span><p className="text-gray-200">{parkCurrent.address}</p></div>
          <div><span className="text-gray-500">City</span><p className="text-gray-200">{parkCurrent.city}</p></div>
          <div><span className="text-gray-500">Capacity</span><p className="text-gray-200">{parkMetrics.tenants} / {parkCurrent.capacity} units</p></div>
          <div className="flex gap-2 flex-wrap">
            <span className="text-gray-500">Focus</span>
            {parkCurrent.focus.map((f) => <Badge key={f}>{f}</Badge>)}
          </div>
        </div>
        <Link to="/park/map"><Button variant="secondary" size="sm" className="mt-4">View on map</Button></Link>
      </Card>
    </div>
  )
}
