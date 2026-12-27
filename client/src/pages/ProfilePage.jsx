import { ProfileDetailsForm } from '@/features/profile/components/ProfileDetailsForm'
import { SecurityCard } from '@/features/profile/components/SecurityCard'

export function ProfilePage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
          Profile & Settings
        </h1>
        <p className="text-sm font-mono text-[var(--text-secondary)]">
          Manage your account details and password.
        </p>
      </div>

      <ProfileDetailsForm />
      <SecurityCard />
    </div>
  )
}
