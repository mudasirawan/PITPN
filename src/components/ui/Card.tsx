import { type ReactNode } from 'react'

type CardProps = {
  children: ReactNode
  className?: string
  hover?: boolean
}

export function Card({ children, className = '', hover = false }: CardProps) {
  return (
    <div className={`rounded-xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-[var(--shadow-glass)] ${hover ? 'transition-all duration-300 hover:bg-white/[0.08] hover:border-white/15 hover-card' : ''} ${className}`}>
      {children}
    </div>
  )
}
