import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { MapContainer, TileLayer, Marker, Popup, ZoomControl } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { mapNodes, mapEdges, type MapNode } from '../data/mock'

// Fix default marker icons in Leaflet with bundlers
const createIcon = (type: MapNode['type']) => {
  const colors = { park: '#10b981', city: '#3b82f6', investor: '#f59e0b' }
  const color = colors[type]
  return L.divIcon({
    className: 'custom-marker',
    html: `<div style="
      width: 24px; height: 24px;
      background: ${color};
      border: 2px solid rgba(255,255,255,0.9);
      border-radius: 50%;
      box-shadow: 0 0 20px ${color}, 0 0 40px ${color}80;
    "></div>`,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
  })
}

function MapContent({
  nodes,
  onMarkerClick,
}: {
  nodes: MapNode[]
  onMarkerClick: (node: MapNode) => void
}) {
  return (
    <>
      {nodes.map((node) => (
        <Marker
          key={node.id}
          position={[node.lat, node.lng]}
          icon={createIcon(node.type)}
          eventHandlers={{ click: () => onMarkerClick(node) }}
        >
          <Popup>
            <strong>{node.name}</strong>
            {node.details?.companies != null && (
              <p className="text-sm mt-1">{node.details.companies} companies</p>
            )}
            {node.details?.focus && (
              <p className="text-xs text-gray-500">{node.details.focus.join(', ')}</p>
            )}
          </Popup>
        </Marker>
      ))}
    </>
  )
}

function SidePanel({ node, onClose }: { node: MapNode | null; onClose: () => void }) {
  if (!node) return null
  const details = node.details
  return (
    <div className="absolute top-4 right-4 bottom-4 w-[340px] rounded-2xl border border-white/10 bg-pitpn-dark/95 backdrop-blur-xl shadow-[0_0_60px_-15px_rgba(59,130,246,0.3)] z-[1000] flex flex-col overflow-hidden">
      <div className="p-4 border-b border-white/10 flex items-center justify-between">
        <h3 className="font-semibold text-white">Node details</h3>
        <button
          type="button"
          onClick={onClose}
          className="text-gray-500 hover:text-white p-1 rounded"
          aria-label="Close"
        >
          ✕
        </button>
      </div>
      <div className="p-4 flex-1 overflow-y-auto">
        <div className="rounded-xl bg-white/5 border border-white/10 p-4">
          <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">
            {node.type}
          </span>
          <h4 className="text-lg font-semibold text-white mt-1">{node.name}</h4>
          {details?.companies != null && (
            <p className="mt-2 text-sm text-gray-400">
              <span className="text-emerald-400 font-medium">{details.companies}</span> companies
            </p>
          )}
          {details?.focus && details.focus.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {details.focus.map((f) => (
                <span
                  key={f}
                  className="rounded-full border border-white/20 bg-white/5 px-2.5 py-0.5 text-xs text-gray-300"
                >
                  {f}
                </span>
              ))}
            </div>
          )}
          {details?.portfolio != null && (
            <p className="mt-2 text-sm text-gray-400">
              Portfolio: <span className="text-amber-400">{details.portfolio}</span> investments
            </p>
          )}
          {details?.avgCheck && (
            <p className="text-sm text-gray-500">Check size: {details.avgCheck}</p>
          )}
        </div>
      </div>
    </div>
  )
}

function NetworkViz({ nodes, selectedId }: { nodes: MapNode[]; selectedId: string | null }) {
  const width = 280
  const height = 180
  const padding = 28
  const cols = 4
  const nodePositions = useMemo(() => {
    const pos: Record<string, { x: number; y: number }> = {}
    nodes.forEach((n, i) => {
      const col = i % cols
      const row = Math.floor(i / cols)
      const w = width - 2 * padding
      const h = height - 2 * padding
      pos[n.id] = {
        x: padding + (col * w) / (cols - 1 || 1),
        y: padding + (row * h) / (Math.ceil(nodes.length / cols) - 1 || 1),
      }
    })
    return pos
  }, [nodes])

  const edges = mapEdges.filter((e) => nodePositions[e.from] && nodePositions[e.to])

  return (
    <div className="absolute bottom-4 left-4 w-[300px] rounded-2xl border border-white/10 bg-pitpn-dark/95 backdrop-blur-xl shadow-[0_0_40px_-10px_rgba(16,185,129,0.25)] z-[1000] overflow-hidden">
      <div className="p-3 border-b border-white/10">
        <h3 className="text-sm font-semibold text-white">Network</h3>
        <p className="text-xs text-gray-500">Parks · Cities · Investors</p>
      </div>
      <svg width={width} height={height} className="block">
        <defs>
          <linearGradient id="edgeGlow" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.8" />
          </linearGradient>
        </defs>
        {edges.map((e, i) => {
          const a = nodePositions[e.from]
          const b = nodePositions[e.to]
          if (!a || !b) return null
          return (
            <line
              key={`${e.from}-${e.to}-${i}`}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              stroke="url(#edgeGlow)"
              strokeWidth="1.5"
              strokeOpacity="0.6"
              className="drop-shadow-[0_0_6px_rgba(16,185,129,0.5)]"
            />
          )
        })}
        {nodes.map((n) => {
          const p = nodePositions[n.id]
          if (!p) return null
          const isSelected = n.id === selectedId
          const color = n.type === 'park' ? '#10b981' : n.type === 'city' ? '#3b82f6' : '#f59e0b'
          return (
            <g key={n.id}>
              {isSelected && (
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={14}
                  fill="none"
                  stroke={color}
                  strokeWidth="2"
                  strokeOpacity="0.8"
                  className="animate-pulse"
                />
              )}
              <circle
                cx={p.x}
                cy={p.y}
                r={6}
                fill={color}
                className="drop-shadow-[0_0_8px_currentColor]"
                style={{ filter: `drop-shadow(0 0 6px ${color})` }}
              />
            </g>
          )
        })}
      </svg>
    </div>
  )
}

export function InnovationMap() {
  const [showParks, setShowParks] = useState(true)
  const [showCities, setShowCities] = useState(true)
  const [showInvestors, setShowInvestors] = useState(true)
  const [selectedNode, setSelectedNode] = useState<MapNode | null>(null)

  const filteredNodes = useMemo(
    () =>
      mapNodes.filter((n) => {
        if (n.type === 'park' && !showParks) return false
        if (n.type === 'city' && !showCities) return false
        if (n.type === 'investor' && !showInvestors) return false
        return true
      }),
    [showParks, showCities, showInvestors]
  )

  const parkCenter: [number, number] = [30.3753, 69.3451]
  const zoom = 5

  return (
    <div className="fixed inset-0 bg-pitpn-dark flex flex-col">
      {/* Top bar */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-pitpn-dark/90 backdrop-blur-xl z-[1001] shrink-0">
        <div className="flex items-center gap-4">
          <Link
            to="/"
            className="text-sm text-gray-500 hover:text-white transition-colors"
          >
            ← PITPN
          </Link>
          <h1 className="text-xl font-bold text-white">
            Pakistan Innovation Map
          </h1>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-4 text-sm">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showParks}
                onChange={(e) => setShowParks(e.target.checked)}
                className="rounded border-white/30 bg-white/5 text-emerald-500 focus:ring-emerald-500/50"
              />
              <span className="text-gray-400">Parks</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showCities}
                onChange={(e) => setShowCities(e.target.checked)}
                className="rounded border-white/30 bg-white/5 text-blue-500 focus:ring-blue-500/50"
              />
              <span className="text-gray-400">Cities</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showInvestors}
                onChange={(e) => setShowInvestors(e.target.checked)}
                className="rounded border-white/30 bg-white/5 text-amber-500 focus:ring-amber-500/50"
              />
              <span className="text-gray-400">Investors</span>
            </label>
          </div>
        </div>
      </header>

      {/* Map */}
      <div className="flex-1 relative min-h-0">
        <MapContainer
          center={parkCenter}
          zoom={zoom}
          className="w-full h-full z-0 [&_.leaflet-tile-pane]:opacity-90"
          zoomControl={false}
        >
          <ZoomControl position="topright" />
          <TileLayer
            attribution='&copy; <a href="https://carto.com/">CARTO</a>'
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          />
          <MapContent nodes={filteredNodes} onMarkerClick={setSelectedNode} />
        </MapContainer>

        {/* Glow overlay frame */}
        <div
          className="pointer-events-none absolute inset-0 z-[999] rounded-none border border-white/5"
          style={{
            boxShadow: 'inset 0 0 120px -30px rgba(59, 130, 246, 0.15), inset 0 0 80px -20px rgba(16, 185, 129, 0.1)',
          }}
        />

        <SidePanel node={selectedNode} onClose={() => setSelectedNode(null)} />
        <NetworkViz nodes={filteredNodes} selectedId={selectedNode?.id ?? null} />
      </div>
    </div>
  )
}
