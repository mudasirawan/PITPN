import { Card } from '../../components/ui/Card'
import { parkCurrent } from '../../data/mock'

export function ParkMap() {
  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${parkCurrent.lng - 0.02}%2C${parkCurrent.lat - 0.02}%2C${parkCurrent.lng + 0.02}%2C${parkCurrent.lat + 0.02}&layer=mapnik&marker=${parkCurrent.lat}%2C${parkCurrent.lng}`

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-semibold text-white">Map View</h2>
        <p className="mt-1 text-sm text-gray-500">Park location and vicinity.</p>
      </div>

      <Card className="overflow-hidden p-0">
        <div className="aspect-video w-full bg-pitpn-card relative">
          <iframe
            title="Park location map"
            src={mapUrl}
            className="absolute inset-0 w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        <div className="p-4 border-t border-white/10">
          <p className="font-medium text-white">{parkCurrent.name}</p>
          <p className="text-sm text-gray-500">{parkCurrent.address}, {parkCurrent.city}</p>
          <p className="text-xs text-gray-500 mt-1">Coordinates: {parkCurrent.lat.toFixed(4)}, {parkCurrent.lng.toFixed(4)}</p>
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="font-semibold text-white mb-4">Location details</h3>
        <dl className="grid gap-3 sm:grid-cols-2 text-sm">
          <div><dt className="text-gray-500">Address</dt><dd className="text-gray-200">{parkCurrent.address}</dd></div>
          <div><dt className="text-gray-500">City</dt><dd className="text-gray-200">{parkCurrent.city}</dd></div>
          <div><dt className="text-gray-500">Latitude</dt><dd className="text-gray-200">{parkCurrent.lat}</dd></div>
          <div><dt className="text-gray-500">Longitude</dt><dd className="text-gray-200">{parkCurrent.lng}</dd></div>
        </dl>
      </Card>
    </div>
  )
}
