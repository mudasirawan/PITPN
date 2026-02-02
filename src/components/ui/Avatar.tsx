const colorClasses = [
  'bg-blue-500/30 text-blue-400',
  'bg-emerald-500/30 text-emerald-400',
  'bg-amber-500/30 text-amber-400',
  'bg-violet-500/30 text-violet-400',
  'bg-rose-500/30 text-rose-400',
  'bg-cyan-500/30 text-cyan-400',
]

function hash(str: string): number {
  let h = 0
  for (let i = 0; i < str.length; i++) h = ((h << 5) - h) + str.charCodeAt(i) | 0
  return Math.abs(h)
}

type AvatarProps = {
  initials: string
  size?: 'sm' | 'md' | 'lg'
  className?: string
  colorIndex?: number
}

const sizes = {
  sm: 'size-8 text-xs',
  md: 'size-10 text-sm',
  lg: 'size-12 text-base',
}

export function Avatar({ initials, size = 'md', className = '', colorIndex }: AvatarProps) {
  const index = colorIndex ?? hash(initials) % colorClasses.length
  const color = colorClasses[index]
  return (
    <div
      className={`inline-flex shrink-0 items-center justify-center rounded-xl font-semibold ${sizes[size]} ${color} ${className}`}
      role="img"
      aria-label={initials}
    >
      {initials.slice(0, 2).toUpperCase()}
    </div>
  )
}
