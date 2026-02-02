import { useState } from 'react'
import { Card } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { parkOpportunities } from '../../data/mock'

export function ParkOpportunities() {
  const [showForm, setShowForm] = useState(false)

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-white">Opportunities</h2>
          <p className="mt-1 text-sm text-gray-500">Post and manage jobs, programs, and partnership calls.</p>
        </div>
        <Button size="sm" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : 'Post opportunity'}
        </Button>
      </div>

      {showForm && (
        <Card className="p-6">
          <h3 className="font-semibold text-white mb-4">Post new opportunity</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="Title" placeholder="e.g. Backend Engineer" />
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-400">Type</label>
              <select className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-gray-100 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30">
                <option value="job">Job</option>
                <option value="program">Program</option>
                <option value="partnership">Partnership</option>
              </select>
            </div>
            <Input label="Company / Source" placeholder="Park or company name" className="sm:col-span-2" />
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-sm font-medium text-gray-400">Description</label>
              <textarea
                rows={3}
                placeholder="Brief description..."
                className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-gray-100 placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
              />
            </div>
          </div>
          <div className="mt-4 flex gap-2">
            <Button type="button">Publish</Button>
            <Button variant="ghost" type="button" onClick={() => setShowForm(false)}>Cancel</Button>
          </div>
        </Card>
      )}

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/10">
                <th className="px-6 py-4 text-xs font-medium uppercase tracking-wider text-gray-500">Title</th>
                <th className="px-6 py-4 text-xs font-medium uppercase tracking-wider text-gray-500">Type</th>
                <th className="px-6 py-4 text-xs font-medium uppercase tracking-wider text-gray-500">Posted by</th>
                <th className="px-6 py-4 text-xs font-medium uppercase tracking-wider text-gray-500">Posted</th>
                <th className="px-6 py-4 text-xs font-medium uppercase tracking-wider text-gray-500">Applicants</th>
                <th className="px-6 py-4 text-xs font-medium uppercase tracking-wider text-gray-500">Status</th>
                <th className="px-6 py-4 text-xs font-medium uppercase tracking-wider text-gray-500">Actions</th>
              </tr>
            </thead>
            <tbody>
              {parkOpportunities.map((o) => (
                <tr key={o.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4 font-medium text-white">{o.title}</td>
                  <td className="px-6 py-4"><Badge variant="info">{o.type}</Badge></td>
                  <td className="px-6 py-4 text-gray-400">{o.company}</td>
                  <td className="px-6 py-4 text-gray-400">{o.posted}</td>
                  <td className="px-6 py-4 text-gray-400">{o.applicants}</td>
                  <td className="px-6 py-4">
                    <Badge variant={o.status === 'Open' ? 'success' : 'default'}>{o.status}</Badge>
                  </td>
                  <td className="px-6 py-4">
                    <Button variant="ghost" size="sm">View</Button>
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
