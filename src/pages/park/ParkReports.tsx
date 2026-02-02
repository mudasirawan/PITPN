import { Card } from '../../components/ui/Card'
import { MiniChart, MiniLineChart } from '../../components/ui/MiniChart'
import { parkMetrics, parkReportsData } from '../../data/mock'

export function ParkReports() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-semibold text-white">Reports</h2>
        <p className="mt-1 text-sm text-gray-500">Park metrics and analytics.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { value: parkMetrics.tenants, label: 'Tenants', change: parkMetrics.tenantsChange },
          { value: `${parkMetrics.occupancy}%`, label: 'Occupancy', change: parkMetrics.occupancyChange },
          { value: parkMetrics.applications, label: 'Applications', change: parkMetrics.applicationsChange },
          { value: parkMetrics.opportunities, label: 'Opportunities', change: parkMetrics.opportunitiesChange },
        ].map((s) => (
          <Card key={s.label} className="p-5">
            <p className="text-2xl font-bold text-white">{s.value}</p>
            <p className="text-sm text-gray-500">{s.label}</p>
            <p className="mt-1 text-xs text-emerald-400">{s.change} vs last period</p>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <h3 className="font-semibold text-white mb-4">Tenants over time (6 months)</h3>
          <MiniLineChart data={parkReportsData.tenantsByMonth} />
        </Card>
        <Card className="p-6">
          <h3 className="font-semibold text-white mb-4">Occupancy (6 months)</h3>
          <MiniChart data={parkReportsData.occupancyByMonth} barClass="bg-emerald-500/60" />
        </Card>
      </div>

      <Card className="p-6">
        <h3 className="font-semibold text-white mb-4">Application pipeline</h3>
        <MiniChart data={parkReportsData.applicationsByMonth} barClass="bg-blue-500/60" />
        <p className="mt-4 text-sm text-gray-500">Pending applications per month</p>
      </Card>
    </div>
  )
}
