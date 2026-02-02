import { Card } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { parks } from '../../data/mock'

export function DashboardParks() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-white">Technology Parks</h2>
        <Button size="sm">Add park</Button>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {parks.map((park) => (
          <Card key={park.id} hover className="p-6">
            <div className="flex items-start justify-between">
              <span className="text-3xl">{park.logo}</span>
              <Badge variant="info">{park.companies} companies</Badge>
            </div>
            <h3 className="mt-4 text-lg font-semibold text-white">{park.name}</h3>
            <p className="text-sm text-gray-500">{park.city}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {park.focus.map((f) => (
                <Badge key={f}>{f}</Badge>
              ))}
            </div>
            <div className="mt-6 flex gap-2">
              <Button variant="secondary" size="sm">Manage</Button>
              <Button variant="ghost" size="sm">Analytics</Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
