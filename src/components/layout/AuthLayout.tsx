import { Link } from 'react-router-dom'
import { type ReactNode } from 'react'

type AuthLayoutProps = {
  children: ReactNode
  title: string
  subtitle?: string
}

export function AuthLayout({ children, title, subtitle }: AuthLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 py-12">
      <Link
        to="/"
        className="absolute left-6 top-6 text-sm text-gray-500 hover:text-gray-300 transition-colors"
      >
        ← Back to PITPN
      </Link>
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold text-white">{title}</h1>
          {subtitle && <p className="mt-2 text-sm text-gray-500">{subtitle}</p>}
        </div>
        {children}
      </div>
    </div>
  )
}
