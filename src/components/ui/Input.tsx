import { type InputHTMLAttributes, type ReactNode } from 'react'

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  icon?: ReactNode
  error?: string
  label?: string
}

export function Input({ icon, error, label, className = '', id, ...props }: InputProps) {
  const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-')
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={inputId} className="mb-1.5 block text-sm font-medium text-gray-400">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <div className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2">
            {icon}
          </div>
        )}
        <input
          id={inputId}
          className={`
            w-full rounded-lg border bg-white/5 py-2.5 pr-4 text-gray-100 placeholder-gray-500
            backdrop-blur-sm transition-colors focus:outline-none focus:ring-2
            ${icon ? 'pl-10' : 'pl-4'}
            ${error
              ? 'border-red-500/50 focus:border-red-500 focus:ring-red-500/30'
              : 'border-white/10 focus:border-blue-500 focus:ring-blue-500/30'
            }
            ${className}
          `}
          {...props}
        />
      </div>
      {error && (
        <p className="mt-1.5 flex items-center gap-1.5 text-sm text-red-400" role="alert">
          <span className="inline-block size-4 rounded-full bg-red-500/20 flex items-center justify-center text-red-400">!</span>
          {error}
        </p>
      )}
    </div>
  )
}
