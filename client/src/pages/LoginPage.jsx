import { Link } from 'react-router-dom'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui'
import { ROUTES } from '@/constants/routes'
import { LoginForm } from '@/features/auth/components/LoginForm'

export function LoginPage() {
  return (
    <div className="mx-auto max-w-md py-8 sm:py-12">
      <Card glow>
        <CardHeader>
          <CardTitle>Sign in to mino</CardTitle>
          <CardDescription>
            Access your shortened links, analytics, and developer profile.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <LoginForm />
          <p className="text-center text-xs text-[var(--text-secondary)]">
            Don&apos;t have an account?{' '}
            <Link
              to={ROUTES.REGISTER}
              className="font-mono font-medium text-emerald-600 dark:text-emerald-400 hover:underline"
            >
              Register
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
