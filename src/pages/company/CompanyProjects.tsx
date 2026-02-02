import { Card } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { companyProjects } from '../../data/mock'

export function CompanyProjects() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-white">Projects</h2>
          <p className="mt-1 text-sm text-gray-500">Manage and showcase your active projects.</p>
        </div>
        <Button size="sm">Add project</Button>
      </div>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/10">
                <th className="px-6 py-4 text-xs font-medium uppercase tracking-wider text-gray-500">Project</th>
                <th className="px-6 py-4 text-xs font-medium uppercase tracking-wider text-gray-500">Status</th>
                <th className="px-6 py-4 text-xs font-medium uppercase tracking-wider text-gray-500">Progress</th>
                <th className="px-6 py-4 text-xs font-medium uppercase tracking-wider text-gray-500">Partner</th>
                <th className="px-6 py-4 text-xs font-medium uppercase tracking-wider text-gray-500">Actions</th>
              </tr>
            </thead>
            <tbody>
              {companyProjects.map((p) => (
                <tr key={p.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4 font-medium text-white">{p.name}</td>
                  <td className="px-6 py-4">
                    <Badge variant={p.status === 'Active' ? 'success' : p.status === 'Pilot' ? 'info' : 'default'}>
                      {p.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 w-24">
                      <div className="h-2 flex-1 rounded-full bg-white/10 overflow-hidden">
                        <div className="h-full rounded-full bg-blue-500" style={{ width: `${p.progress}%` }} />
                      </div>
                      <span className="text-sm text-gray-400">{p.progress}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-400">{p.partner}</td>
                  <td className="px-6 py-4">
                    <Button variant="ghost" size="sm">Edit</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
