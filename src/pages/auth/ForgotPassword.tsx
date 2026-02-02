import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AuthLayout } from '../../components/layout/AuthLayout'
import { AuthCard } from '../../components/ui/AuthCard'
import { Input } from '../../components/ui/Input'
import { Button } from '../../components/ui/Button'
import { IconEmail } from '../../components/ui/Icons'

export function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const [success, setSuccess] = useState(false)

  const mockValidate = () => {
    if (!email.trim()) {
      setError('Email is required')
      return false
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Enter a valid email')
      return false
    }
    setError(null)
    return true
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    if (!mockValidate()) return
    // Mock success – show confirmation
    setSuccess(true)
  }

  if (success) {
    return (
      <AuthLayout title="Check your email" subtitle="Password reset link sent">
        <AuthCard>
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-center">
            <p className="text-emerald-400 text-sm">
              We’ve sent a reset link to <strong className="text-white">{email}</strong>. Check your inbox and spam folder.
            </p>
          </div>
          <Link to="/login">
            <Button variant="secondary" size="lg" className="btn-auth w-full mt-6">
              Back to sign in
            </Button>
          </Link>
        </AuthCard>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout title="Reset password" subtitle="Enter your email and we’ll send a reset link">
      <AuthCard>
        <form onSubmit={handleSubmit} className="space-y-5">
          <Input
            label="Email"
            type="email"
            placeholder="you@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            icon={<IconEmail />}
            error={submitted ? error ?? undefined : undefined}
            autoComplete="email"
          />
          <Button type="submit" size="lg" className="btn-auth w-full">
            Send reset link
          </Button>
        </form>
        <p className="mt-6 text-center text-sm text-gray-500">
          Remember your password?{' '}
          <Link to="/login" className="text-blue-400 hover:text-blue-300 font-medium">
            Sign in
          </Link>
        </p>
      </AuthCard>
    </AuthLayout>
  )
}
