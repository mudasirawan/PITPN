type SkeletonProps = {
  className?: string
}

export function Skeleton({ className = '' }: SkeletonProps) {
  return (
    <div
      className={`rounded-md bg-white/10 animate-pulse ${className}`}
      aria-hidden
    />
  )
}

export function SkeletonCard() {
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-5 space-y-3">
      <Skeleton className="h-6 w-1/3" />
      <Skeleton className="h-8 w-16" />
      <Skeleton className="h-4 w-full" />
    </div>
  )
}

export function SkeletonTable({ rows = 5 }: { rows?: number }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 overflow-hidden">
      <div className="flex gap-4 px-6 py-4 border-b border-white/10">
        {[1, 2, 3, 4].map((i) => (
          <Skeleton key={i} className="h-4 flex-1 min-w-[80px]" />
        ))}
      </div>
      <div className="divide-y divide-white/5">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="flex gap-4 px-6 py-4">
            {[1, 2, 3, 4].map((j) => (
              <Skeleton key={j} className="h-4 flex-1 min-w-[60px]" />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
