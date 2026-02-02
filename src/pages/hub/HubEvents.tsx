import { Card } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { hubEvents } from '../../data/mock'

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MOCK_CALENDAR_DAYS = [
  [0, 0, 0, 0, 0, 1, 2],
  [3, 4, 5, 6, 7, 8, 9],
  [10, 11, 12, 13, 14, 15, 16],
  [17, 18, 19, 20, 21, 22, 23],
  [24, 25, 26, 27, 28, 0, 0],
]

export function HubEvents() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-semibold text-white">Events</h2>
        <p className="mt-1 text-sm text-gray-500">PITPN events and calendar.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Calendar panel */}
        <Card className="p-6 lg:col-span-1">
          <h3 className="font-semibold text-white mb-4">February 2025</h3>
          <div className="grid grid-cols-7 gap-1 text-center text-xs">
            {DAYS.map((d) => (
              <span key={d} className="text-gray-500 font-medium py-1">
                {d}
              </span>
            ))}
            {MOCK_CALENDAR_DAYS.flat().map((d, i) => (
              <button
                key={i}
                type="button"
                className={`aspect-square rounded-lg flex items-center justify-center text-sm ${
                  d === 0 ? 'text-gray-600' : 'text-gray-300 hover:bg-white/10'
                } ${[15, 18, 20, 22, 25].includes(d) ? 'bg-blue-500/20 text-blue-400' : ''}`}
              >
                {d || ''}
              </button>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-3">Days with events highlighted</p>
        </Card>

        {/* Event list */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="font-semibold text-white">Upcoming events</h3>
          {hubEvents.map((e) => (
            <Card key={e.id} hover className="p-4 flex items-start gap-4">
              <div className="shrink-0 w-12 rounded-lg bg-blue-500/20 flex flex-col items-center justify-center py-1">
                <span className="text-xs text-gray-500">
                  {new Date(e.date).toLocaleDateString('en-US', { month: 'short' })}
                </span>
                <span className="text-lg font-bold text-white">
                  {new Date(e.date).getDate()}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-white">{e.title}</h4>
                <p className="text-sm text-gray-500 mt-0.5">{e.time} · {e.location}</p>
                <Badge variant="info" className="mt-2">{e.type}</Badge>
              </div>
              <Button variant="secondary" size="sm" className="shrink-0">Register</Button>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
