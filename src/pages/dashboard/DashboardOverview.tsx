import { useState, useEffect } from 'react'
import { Card } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'
import { SkeletonCard } from '../../components/ui/Skeleton'
import { stats, recentActivity } from '../../data/mock'

export function DashboardOverview() {
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400)
    return () => clearTimeout(t)
  }, [])

  if (loading) {
    return (
      <div className="space-y-8">
        <div className="h-7 w-48 rounded-md bg-white/10 animate-pulse" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-white/5 p-6 space-y-3">
            <div className="h-5 w-32 rounded bg-white/10 animate-pulse" />
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-4 w-full rounded bg-white/10 animate-pulse" />
            ))}
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-6 space-y-3">
            <div className="h-5 w-28 rounded bg-white/10 animate-pulse" />
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-10 w-full rounded bg-white/10 animate-pulse" />
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <h2 className="text-xl font-semibold text-white">Overview</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { value: stats.parks, label: 'Parks', icon: '🏛️', change: '+2' },
          { value: stats.companies, label: 'Companies', icon: '🏢', change: '+12' },
          { value: stats.investors, label: 'Investors', icon: '💰', change: '+5' },
          { value: stats.jobs, label: 'Opportunities', icon: '📋', change: '+28' },
        ].map((item) => (
          <Card key={item.label} hover className="p-5">
            <div className="flex items-center justify-between">
              <span className="text-2xl">{item.icon}</span>
              <Badge variant="success">{item.change} this month</Badge>
            </div>
            <p className="mt-3 text-2xl font-bold text-white">{item.value}</p>
            <p className="text-sm text-gray-500">{item.label}</p>
          </Card>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <h3 className="font-semibold text-white mb-4">Recent activity</h3>
          <ul className="space-y-3">
            {recentActivity.map((a) => (
              <li key={a.id} className="flex items-center gap-3 text-sm">
                <span className="h-2 w-2 rounded-full bg-blue-500" />
                <span className="text-gray-400">{a.text}</span>
                <span className="text-gray-500 ml-auto">{a.time}</span>
              </li>
            ))}
          </ul>
        </Card>
        <Card className="p-6">
          <h3 className="font-semibold text-white mb-4">Quick actions</h3>
          <div className="grid gap-3">
            {['Add new park', 'Register company', 'Invite investor', 'View reports'].map((action) => (
              <button key={action} className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-left text-sm text-gray-300 hover:bg-white/10 transition-colors">
                {action}
              </button>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
