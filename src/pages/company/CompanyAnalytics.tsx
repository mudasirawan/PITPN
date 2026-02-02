import { Card } from '../../components/ui/Card'
import { MiniChart, MiniLineChart } from '../../components/ui/MiniChart'
import { companyAnalytics, companyStats } from '../../data/mock'

export function CompanyAnalytics() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-semibold text-white">Analytics</h2>
        <p className="mt-1 text-sm text-gray-500">Profile and partnership metrics.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { value: companyStats.profileViews, label: 'Profile views', change: companyStats.profileViewsChange },
          { value: companyStats.partnerships, label: 'Partnerships', change: companyStats.partnershipsChange },
          { value: companyStats.projects, label: 'Projects', change: companyStats.projectsChange },
          { value: companyStats.investors, label: 'Investors', change: companyStats.investorsChange },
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
          <h3 className="font-semibold text-white mb-4">Profile views (last 7 days)</h3>
          <MiniLineChart data={companyAnalytics.viewsByWeek} />
          <p className="mt-4 text-sm text-gray-500">Daily profile view count</p>
        </Card>

        <Card className="p-6">
          <h3 className="font-semibold text-white mb-4">Partnerships (last 6 months)</h3>
          <MiniChart data={companyAnalytics.partnershipsByMonth} />
          <p className="mt-4 text-sm text-gray-500">New partnerships per month</p>
        </Card>
      </div>

      <Card className="p-6">
        <h3 className="font-semibold text-white mb-4">Top referrers</h3>
        <div className="space-y-4">
          {companyAnalytics.topReferrers.map((r, i) => (
            <div key={r.name} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-gray-500 w-6">{i + 1}</span>
                <span className="text-gray-200">{r.name}</span>
              </div>
              <span className="font-medium text-white">{r.count} views</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
