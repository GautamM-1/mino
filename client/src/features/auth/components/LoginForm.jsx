import { useState } from 'react'
import { Lock, User } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Button, Input } from '@/components/ui'
import { ROUTES } from '@/constants/routes'
import { useAuth } from '@/hooks/useAuth'
import { useToast } from '@/hooks/useToast'
import { loginSchema } from '@/validators/auth.validator'
import { mapApiErrors, parseWithZod } from '@/validators/parseWithZod'

export function LoginForm() {
  const { login } = useAuth()
  const { toast } = useToast()
  const navigate = useNavigate()
  const location = useLocation()

  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const redirectTo = location.state?.from?.pathname || ROUTES.DASHBOARD

  const handleSubmit = async (e) => {
    e.preventDefault()
    const parsed = parseWithZod(loginSchema, { identifier, password })
    if (!parsed.success) {
      setErrors(parsed.fieldErrors)
      return
    }

    setErrors({})
    setIsSubmitting(true)
    try {
      const value = parsed.data.identifier
      const credentials = value.includes('@')
        ? { email: value, password: parsed.data.password }
        : { username: value, password: parsed.data.password }

      const user = await login(credentials)
      toast.success('Welcome back', `Signed in as @${user.username}`)
      navigate(redirectTo, { replace: true })
    } catch (err) {
      const apiFields = mapApiErrors(err.errors)
      if (apiFields.email || apiFields.username) {
        apiFields.identifier = apiFields.email || apiFields.username
      }
      setErrors(
        Object.keys(apiFields).length > 0 ? apiFields : { form: err.message }
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Email or Username"
        type="text"
        value={identifier}
        onChange={(e) => setIdentifier(e.target.value)}
        error={errors.identifier}
        placeholder="dev@example.com or dev"
        leftIcon={<User className="h-4 w-4" />}
        autoComplete="username"
      />
      <Input
        label="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        error={errors.password}
        placeholder="••••••••"
        leftIcon={<Lock className="h-4 w-4" />}
        autoComplete="current-password"
      />

      {errors.form && (
        <p className="text-xs font-mono text-rose-500">{errors.form}</p>
      )}

      <Button type="submit" className="w-full" size="lg" isLoading={isSubmitting}>
        Sign in
      </Button>
    </form>
  )
}
