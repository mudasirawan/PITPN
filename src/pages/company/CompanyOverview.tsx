import { Link } from 'react-router-dom'
import { Card } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { MiniChart, MiniLineChart } from '../../components/ui/MiniChart'
import {
  companyStats,
  companyProfile,
  companyActivity,
  companyProjects,
  partnershipRequests,
  companyAnalytics,
} from '../../data/mock'

export function CompanyOverview() {
  return (
    <div className="space-y-8">
      {/* Top stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { value: companyStats.profileViews, label: 'Profile views', change: companyStats.profileViewsChange, icon: '👁️' },
          { value: companyStats.partnerships, label: 'Partnerships', change: companyStats.partnershipsChange, icon: '🤝' },
          { value: companyStats.projects, label: 'Projects', change: companyStats.projectsChange, icon: '📁' },
          { value: companyStats.investors, label: 'Investors', change: companyStats.investorsChange, icon: '💰' },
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
        {/* Left: Activity + Profile */}
        <div className="space-y-6 lg:col-span-2">
          <Card className="p-6">
            <h3 className="font-semibold text-white mb-4">Activity feed</h3>
            <ul className="space-y-3">
              {companyActivity.map((a) => (
                <li key={a.id} className="flex items-start gap-3 text-sm">
                  <span className="h-2 w-2 mt-1.5 rounded-full bg-blue-500 shrink-0" />
                  <span className="text-gray-400">{a.text}</span>
                  <span className="text-gray-500 shrink-0">{a.time}</span>
                </li>
              ))}
            </ul>
            <Link to="/company/collaboration">
              <Button variant="ghost" size="sm" className="mt-4">View all activity</Button>
            </Link>
          </Card>

          <Card className="p-6">
            <h3 className="font-semibold text-white mb-4">Projects showcase</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-gray-500">
                    <th className="pb-3 font-medium">Project</th>
                    <th className="pb-3 font-medium">Status</th>
                    <th className="pb-3 font-medium">Progress</th>
                    <th className="pb-3 font-medium">Partner</th>
                  </tr>
                </thead>
                <tbody>
                  {companyProjects.map((p) => (
                    <tr key={p.id} className="border-b border-white/5">
                      <td className="py-3 font-medium text-white">{p.name}</td>
                      <td className="py-3"><Badge variant={p.status === 'Active' ? 'success' : 'default'}>{p.status}</Badge></td>
                      <td className="py-3">
                        <div className="flex items-center gap-2">
                          <div className="h-1.5 w-16 rounded-full bg-white/10 overflow-hidden">
                            <div className="h-full rounded-full bg-blue-500" style={{ width: `${p.progress}%` }} />
                          </div>
                          <span className="text-gray-400">{p.progress}%</span>
                        </div>
                      </td>
                      <td className="py-3 text-gray-400">{p.partner}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Link to="/company/projects">
              <Button variant="secondary" size="sm" className="mt-4">Manage projects</Button>
            </Link>
          </Card>
        </div>

        {/* Right: Profile card + Partnership requests + Mini charts */}
        <div className="space-y-6">
          <Card className="p-6">
            <h3 className="font-semibold text-white mb-4">Company profile</h3>
            <div className="flex items-start gap-4">
              <div className="size-12 rounded-xl bg-blue-500/20 flex items-center justify-center text-xl font-bold text-blue-400">
                TV
              </div>
              <div>
                <p className="font-semibold text-white">{companyProfile.name}</p>
                <p className="text-sm text-gray-500">{companyProfile.tagline}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Badge variant="info">{companyProfile.sector}</Badge>
                  <Badge variant="success">{companyProfile.stage}</Badge>
                </div>
              </div>
            </div>
            <p className="mt-4 text-sm text-gray-400 line-clamp-2">{companyProfile.description}</p>
            <Link to="/company/profile">
              <Button variant="secondary" size="sm" className="mt-4 w-full">Edit profile</Button>
            </Link>
          </Card>

          <Card className="p-6">
            <h3 className="font-semibold text-white mb-4">Partnership requests</h3>
            <ul className="space-y-3">
              {partnershipRequests.map((r) => (
                <li key={r.id} className="rounded-lg border border-white/10 bg-white/5 p-3">
                  <p className="font-medium text-white text-sm">{r.from}</p>
                  <p className="text-xs text-gray-500">{r.type} · {r.time}</p>
                  <p className="text-xs text-gray-400 mt-1">{r.message}</p>
                  <div className="mt-2 flex gap-2">
                    {r.status === 'pending' && (
                      <>
                        <Button variant="primary" size="sm">Accept</Button>
                        <Button variant="ghost" size="sm">Decline</Button>
                      </>
                    )}
                    {r.status === 'accepted' && <Badge variant="success">Accepted</Badge>}
                  </div>
                </li>
              ))}
            </ul>
            <Link to="/company/collaboration">
              <Button variant="ghost" size="sm" className="mt-4 w-full">View all</Button>
            </Link>
          </Card>

          <Card className="p-6">
            <h3 className="font-semibold text-white mb-4">Profile views (7 days)</h3>
            <MiniLineChart data={companyAnalytics.viewsByWeek} />
          </Card>

          <Card className="p-6">
            <h3 className="font-semibold text-white mb-4">Partnerships (6 months)</h3>
            <MiniChart data={companyAnalytics.partnershipsByMonth} />
          </Card>
        </div>
      </div>
    </div>
  )
}
