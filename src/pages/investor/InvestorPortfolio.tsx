import { Card } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { investorPortfolio } from '../../data/mock'

export function InvestorPortfolio() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-semibold text-white">Portfolio</h2>
        <p className="mt-1 text-sm text-gray-500">Companies you have invested in.</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {investorPortfolio.map((c) => (
          <Card key={c.id} hover className="p-6">
            <div className="flex items-start justify-between">
              <Badge variant="info">{c.sector}</Badge>
              <Badge variant="success">{c.stage}</Badge>
            </div>
            <h3 className="mt-4 text-lg font-semibold text-white">{c.name}</h3>
            <p className="text-sm text-gray-500 mt-1">Invested: <span className="text-white font-medium">{c.invested}</span></p>
            <p className="text-sm text-gray-500">Date: {c.date}</p>
            <Button variant="secondary" size="sm" className="mt-4 w-full">View company</Button>
          </Card>
        ))}
      </div>
    </div>
  )
}
