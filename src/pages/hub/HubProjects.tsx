import { Card } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { hubMatchmakingProjects } from '../../data/mock'

export function HubProjects() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-semibold text-white">Project matchmaking</h2>
        <p className="mt-1 text-sm text-gray-500">Find projects and partners that match your interests.</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {hubMatchmakingProjects.map((p) => (
          <Card key={p.id} hover className="p-6 flex flex-col">
            <div className="flex items-start justify-between">
              <Badge variant="info">{p.sector}</Badge>
              <span className="text-2xl font-bold text-emerald-400">{p.match}%</span>
            </div>
            <h3 className="mt-4 text-lg font-semibold text-white">{p.title}</h3>
            <p className="text-sm text-gray-500 mt-1">{p.owner}</p>
            <p className="text-sm text-gray-400 mt-2">
              Looking for: <span className="text-gray-300">{p.lookingFor}</span>
            </p>
            <div className="mt-6 flex gap-2">
              <Button variant="primary" size="sm" className="flex-1">Connect</Button>
              <Button variant="ghost" size="sm">Details</Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
