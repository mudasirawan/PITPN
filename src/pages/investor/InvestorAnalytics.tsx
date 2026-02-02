import { Card } from '../../components/ui/Card'
import { MiniChart, MiniLineChart } from '../../components/ui/MiniChart'
import { investorAnalytics, investorPortfolio, investorOpportunities } from '../../data/mock'

export function InvestorAnalytics() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-semibold text-white">Deal flow analytics</h2>
        <p className="mt-1 text-sm text-gray-500">Pipeline and portfolio metrics.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { value: investorPortfolio.length, label: 'Portfolio companies' },
          { value: investorOpportunities.length, label: 'Pipeline' },
          { value: '6', label: 'Deals this month' },
          { value: '$4.7M', label: 'Deployed YTD' },
        ].map((s) => (
          <Card key={s.label} className="p-5">
            <p className="text-2xl font-bold text-white">{s.value}</p>
            <p className="text-sm text-gray-500">{s.label}</p>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <h3 className="font-semibold text-white mb-4">Deal flow (6 months)</h3>
          <MiniLineChart data={investorAnalytics.dealFlowByMonth} />
          <p className="mt-4 text-sm text-gray-500">New opportunities per month</p>
        </Card>
        <Card className="p-6">
          <h3 className="font-semibold text-white mb-4">Pipeline by stage</h3>
          <MiniChart data={investorAnalytics.pipelineByStage} barClass="bg-amber-500/60" />
          <p className="mt-4 text-sm text-gray-500">New / Pitch / Review / Meeting</p>
        </Card>
      </div>

      <Card className="p-6">
        <h3 className="font-semibold text-white mb-4">Opportunities by sector</h3>
        <div className="space-y-3">
          {investorAnalytics.sectors.map((s) => (
            <div key={s.name} className="flex items-center justify-between">
              <span className="text-gray-300">{s.name}</span>
              <span className="font-medium text-white">{s.count}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
