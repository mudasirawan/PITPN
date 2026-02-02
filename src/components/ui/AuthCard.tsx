import { type ReactNode } from 'react'

type AuthCardProps = {
  children: ReactNode
  className?: string
}

export function AuthCard({ children, className = '' }: AuthCardProps) {
  return (
    <div
      className={`
        rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[var(--shadow-glass)]
        backdrop-blur-xl sm:p-8
        ${className}
      `}
    >
      {children}
    </div>
  )
}
