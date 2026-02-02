import { Link } from 'react-router-dom'
import { Card } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { Avatar } from '../components/ui/Avatar'
import { Tag } from '../components/ui/Tag'
import { parks, sectorIcons } from '../data/mock'

export function Parks() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white">Technology Parks</h1>
        <p className="mt-2 text-gray-400">National network of innovation and technology parks across Pakistan</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {parks.map((park) => (
          <Card key={park.id} hover className="p-6">
            <div className="flex items-start justify-between gap-3">
              <Avatar initials={park.logo} size="lg" />
              <Badge variant="info">{park.companies} companies</Badge>
            </div>
            <h2 className="mt-4 text-lg font-semibold text-white">{park.name}</h2>
            <p className="text-sm text-gray-500 flex items-center gap-1.5">
              <span aria-hidden>{sectorIcons[park.focus[0]] ?? '📍'}</span>
              {park.city}
            </p>
            {park.address && <p className="text-xs text-gray-600 mt-0.5">{park.address}</p>}
            <div className="mt-4 flex flex-wrap gap-2">
              {park.focus.map((f) => (
                <Tag key={f} variant="outline">
                  {sectorIcons[f] && <span className="mr-1">{sectorIcons[f]}</span>}
                  {f}
                </Tag>
              ))}
            </div>
            <Link to={`/parks`}>
              <Button variant="secondary" size="sm" className="mt-6 w-full">View park</Button>
            </Link>
          </Card>
        ))}
      </div>
    </div>
  )
}
