import { useState } from 'react'
import { AtSign, Lock, Mail, User } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Button, Input } from '@/components/ui'
import { ROUTES } from '@/constants/routes'
import { useAuth } from '@/hooks/useAuth'
import { useToast } from '@/hooks/useToast'
import { registerSchema } from '@/validators/auth.validator'
import { mapApiErrors, parseWithZod } from '@/validators/parseWithZod'

export function RegisterForm() {
  const { register } = useAuth()
  const { toast } = useToast()
  const navigate = useNavigate()

  const [fullName, setFullName] = useState('')
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    const parsed = parseWithZod(registerSchema, {
      fullName,
      username,
      email,
      password,
    })

    if (!parsed.success) {
      setErrors(parsed.fieldErrors)
      return
    }

    setErrors({})
    setIsSubmitting(true)
    try {
      const user = await register(parsed.data)
      toast.success('Account created', `Welcome, @${user.username}`)
      navigate(ROUTES.HOME, { replace: true })
    } catch (err) {
      const apiFields = mapApiErrors(err.errors)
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
        label="Full Name"
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
        error={errors.fullName}
        placeholder="Ada Lovelace"
        leftIcon={<User className="h-4 w-4" />}
        autoComplete="name"
      />
      <Input
        label="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        error={errors.username}
        placeholder="ada_lovelace"
        leftIcon={<AtSign className="h-4 w-4" />}
        inputClassName="font-mono"
        autoComplete="username"
      />
      <Input
        label="Email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        error={errors.email}
        placeholder="ada@example.com"
        leftIcon={<Mail className="h-4 w-4" />}
        autoComplete="email"
      />
      <Input
        label="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        error={errors.password}
        placeholder="At least 6 characters"
        leftIcon={<Lock className="h-4 w-4" />}
        autoComplete="new-password"
      />

      {errors.form && (
        <p className="text-xs font-mono text-rose-500">{errors.form}</p>
      )}

      <Button type="submit" className="w-full" size="lg" isLoading={isSubmitting}>
        Create Account
      </Button>
    </form>
  )
}
