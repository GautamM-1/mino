import { Link } from 'react-router-dom'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui'
import { ROUTES } from '@/constants/routes'
import { RegisterForm } from '@/features/auth/components/RegisterForm'

export function RegisterPage() {
  return (
    <div className="mx-auto max-w-md py-8 sm:py-12">
      <Card glow>
        <CardHeader>
          <CardTitle>Create your account</CardTitle>
          <CardDescription>
            Start managing custom short links and click telemetry.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <RegisterForm />
          <p className="text-center text-xs text-[var(--text-secondary)]">
            Already have an account?{' '}
            <Link
              to={ROUTES.LOGIN}
              className="font-mono font-medium text-emerald-600 dark:text-emerald-400 hover:underline"
            >
              Sign in
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
