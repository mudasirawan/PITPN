import { type ReactNode } from 'react'

type TagProps = {
  children: ReactNode
  variant?: 'default' | 'outline' | 'solid'
  className?: string
}

export function Tag({ children, variant = 'default', className = '' }: TagProps) {
  const variants = {
    default: 'bg-white/5 text-gray-400 border-white/10',
    outline: 'bg-transparent text-gray-400 border-white/20',
    solid: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  }
  return (
    <span className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium ${variants[variant]} ${className}`}>
      {children}
    </span>
  )
}
