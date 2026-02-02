import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthLayout } from '../../components/layout/AuthLayout'
import { AuthCard } from '../../components/ui/AuthCard'
import { Button } from '../../components/ui/Button'

type Role = 'company' | 'park' | 'investor'

const roles: { id: Role; label: string; description: string; icon: string }[] = [
  { id: 'company', label: 'Company / Startup', description: 'Register as a company or startup in the ecosystem', icon: '🏢' },
  { id: 'park', label: 'Technology Park', description: 'Manage or represent a technology park', icon: '🏛️' },
  { id: 'investor', label: 'Investor', description: 'Connect with startups and deploy capital', icon: '💰' },
]

export function RoleSelect() {
  const [selected, setSelected] = useState<Role | null>(null)
  const [error, setError] = useState<string | null>(null)
  const navigate = useNavigate()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!selected) {
      setError('Please select your role')
      return
    }
    setError(null)
    // Mock: redirect to role-specific dashboard
    if (selected === 'company') navigate('/company')
    else if (selected === 'park') navigate('/park')
    else if (selected === 'investor') navigate('/investor')
    else navigate('/dashboard')
  }

  return (
    <AuthLayout title="Choose your role" subtitle="How will you use PITPN?">
      <AuthCard>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-3">
            {roles.map((role) => (
              <button
                key={role.id}
                type="button"
                onClick={() => {
                  setSelected(role.id)
                  setError(null)
                }}
                className={`
                  flex w-full items-center gap-4 rounded-xl border p-4 text-left transition-all
                  ${selected === role.id
                    ? 'border-blue-500/60 bg-blue-500/10 ring-2 ring-blue-500/30'
                    : 'border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/[0.08]'
                  }
                `}
              >
                <span className="text-2xl">{role.icon}</span>
                <div className="flex-1">
                  <p className="font-medium text-white">{role.label}</p>
                  <p className="text-sm text-gray-500">{role.description}</p>
                </div>
                {selected === role.id && (
                  <span className="size-5 rounded-full bg-blue-500 flex items-center justify-center">
                    <svg className="size-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                )}
              </button>
            ))}
          </div>
          {error && (
            <p className="flex items-center gap-2 text-sm text-red-400" role="alert">
              <span className="inline-block size-4 rounded-full bg-red-500/20 flex items-center justify-center text-red-400 text-xs">!</span>
              {error}
            </p>
          )}
          <Button type="submit" size="lg" className="btn-auth w-full">
            Continue to dashboard
          </Button>
        </form>
        <p className="mt-6 text-center text-sm text-gray-500">
          <Link to="/dashboard" className="text-blue-400 hover:text-blue-300">
            Skip for now
          </Link>
        </p>
      </AuthCard>
    </AuthLayout>
  )
}
