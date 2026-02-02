type MiniChartProps = {
  data: number[]
  label?: string
  max?: number
  className?: string
  gradient?: 'blue' | 'emerald' | 'amber' | 'violet'
  barClass?: string
}

const gradients = {
  blue: 'from-blue-500 to-blue-400',
  emerald: 'from-emerald-500 to-emerald-400',
  amber: 'from-amber-500 to-amber-400',
  violet: 'from-violet-500 to-violet-400',
}

export function MiniChart({ data, label, max, className = '', gradient = 'blue', barClass }: MiniChartProps) {
  const cap = max ?? Math.max(...data, 1)
  const barStyle = barClass ?? `bg-gradient-to-t ${gradients[gradient]} opacity-80`
  return (
    <div className={className}>
      {label && <p className="mb-2 text-xs font-medium text-gray-500">{label}</p>}
      <div className="flex items-end gap-1 h-16">
        {data.map((value, i) => (
          <div
            key={i}
            className={`flex-1 min-w-[4px] rounded-t transition-all duration-300 hover:opacity-100 ${barStyle}`}
            style={{ height: `${(value / cap) * 100}%` }}
            title={String(value)}
          />
        ))}
      </div>
    </div>
  )
}

type MiniLineProps = {
  data: number[]
  label?: string
  className?: string
  gradient?: 'blue' | 'emerald' | 'amber'
}

export function MiniLineChart({ data, label, className = '', gradient = 'blue' }: MiniLineProps) {
  const max = Math.max(...data, 1)
  const points = data
    .map((v, i) => `${(i / (data.length - 1)) * 100},${100 - (v / max) * 100}`)
    .join(' ')
  const gradientId = `line-gradient-${gradient}-${Math.random().toString(36).slice(2)}`
  const strokeColors = { blue: '#3b82f6', emerald: '#10b981', amber: '#f59e0b' }
  const stroke = strokeColors[gradient]
  return (
    <div className={className}>
      {label && <p className="mb-2 text-xs font-medium text-gray-500">{label}</p>}
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-16 block">
        <defs>
          <linearGradient id={gradientId} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor={stroke} stopOpacity="0.4" />
            <stop offset="100%" stopColor={stroke} stopOpacity="0.05" />
          </linearGradient>
        </defs>
        <polygon
          fill={`url(#${gradientId})`}
          points={`0,100 ${points} 100,100`}
        />
        <polyline
          fill="none"
          stroke={stroke}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={points}
        />
      </svg>
    </div>
  )
}
