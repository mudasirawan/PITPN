import { type ReactNode } from 'react'

type ButtonProps = {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  onClick?: () => void
  type?: 'button' | 'submit'
}

export function Button({ children, variant = 'primary', size = 'md', className = '', onClick, type = 'button' }: ButtonProps) {
  const base = 'rounded-lg font-medium transition-all duration-200 inline-flex items-center justify-center'
  const variants = {
    primary: 'bg-blue-500 hover:bg-blue-600 text-white shadow-lg shadow-blue-500/25',
    secondary: 'bg-white/10 hover:bg-white/20 text-gray-100 border border-white/10',
    ghost: 'hover:bg-white/10 text-gray-300',
    outline: 'border border-blue-500/50 text-blue-400 hover:bg-blue-500/10',
  }
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
  }
  return (
    <button type={type} onClick={onClick} className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}>
      {children}
    </button>
  )
}
