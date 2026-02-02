import { Link } from 'react-router-dom'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { stats, recentActivity } from '../data/mock'

const activityIcons: Record<string, string> = {
  company: '🏢',
  funding: '💰',
  park: '🏛️',
  investor: '👤',
}

export function Home() {
  return (
    <div className="min-h-screen">
      <section className="relative overflow-hidden border-b border-white/10 px-8 py-24 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-500/10 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-5xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Pakistan Innovation &<br />
            <span className="bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">Technology Parks Network</span>
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-400">
            One national ecosystem for technology parks, companies, startups, and investors.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link to="/parks"><Button size="lg">Explore Parks</Button></Link>
            <Link to="/companies"><Button variant="outline" size="lg">Browse Companies</Button></Link>
          </div>
        </div>
      </section>

      <section className="px-8 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-2xl font-semibold text-white mb-8">Network at a glance</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              { value: stats.parks, label: 'Technology Parks', icon: '🏛️' },
              { value: stats.companies, label: 'Companies', icon: '🏢' },
              { value: stats.investors, label: 'Investors', icon: '💰' },
              { value: stats.jobs, label: 'Opportunities', icon: '📋' },
            ].map((item) => (
              <Card key={item.label} hover className="p-6">
                <span className="text-2xl">{item.icon}</span>
                <p className="mt-2 text-3xl font-bold text-white">{item.value}</p>
                <p className="text-sm text-gray-500">{item.label}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="px-8 py-16">
        <div className="mx-auto max-w-6xl grid lg:grid-cols-2 gap-8">
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Recent activity</h3>
            <ul className="space-y-3">
              {recentActivity.map((a) => (
                <li key={a.id} className="flex items-start gap-3 text-sm">
                  <span
                    className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-white/10 text-base"
                    aria-hidden
                  >
                    {activityIcons[(a as { type?: string }).type ?? ''] ?? '•'}
                  </span>
                  <div className="min-w-0 flex-1">
                    <span className="text-gray-400">{a.text}</span>
                    <span className="ml-2 text-gray-500 shrink-0">{a.time}</span>
                  </div>
                </li>
              ))}
            </ul>
          </Card>
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Who uses PITPN</h3>
            <div className="grid grid-cols-2 gap-4">
              {['Technology Parks', 'Companies & Startups', 'Investors', 'Government'].map((role) => (
                <div key={role} className="rounded-lg border border-white/10 bg-white/5 p-4">
                  <p className="font-medium text-gray-200">{role}</p>
                  <p className="text-xs text-gray-500 mt-1">Join the network</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>
    </div>
  )
}
