import { useState } from 'react'
import { Mail, Pencil } from 'lucide-react'
import {
  Avatar,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
} from '@/components/ui'
import { useAuth } from '@/hooks/useAuth'
import { useToast } from '@/hooks/useToast'
import { updateProfileSchema } from '@/validators/auth.validator'
import { mapApiErrors, parseWithZod } from '@/validators/parseWithZod'

export function ProfileDetailsForm() {
  const { user, updateProfile } = useAuth()
  const { toast } = useToast()

  const [isEditing, setIsEditing] = useState(false)
  const [fullName, setFullName] = useState(user?.fullName || '')
  const [email, setEmail] = useState(user?.email || '')
  const [errors, setErrors] = useState({})
  const [isSaving, setIsSaving] = useState(false)

  const handleStartEdit = () => {
    setFullName(user?.fullName || '')
    setEmail(user?.email || '')
    setErrors({})
    setIsEditing(true)
  }

  const handleCancel = () => {
    setFullName(user?.fullName || '')
    setEmail(user?.email || '')
    setErrors({})
    setIsEditing(false)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const parsed = parseWithZod(updateProfileSchema, { fullName, email })
    if (!parsed.success) {
      setErrors(parsed.fieldErrors)
      return
    }

    setErrors({})
    setIsSaving(true)
    try {
      await updateProfile(parsed.data)
      toast.success('Profile updated', 'Your account details were saved.')
      setIsEditing(false)
    } catch (err) {
      const apiFields = mapApiErrors(err.errors)
      if (Object.keys(apiFields).length > 0) {
        setErrors(apiFields)
      } else {
        toast.error('Update failed', err.message)
      }
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <Card className="bg-[var(--bg-surface)]/90 backdrop-blur-sm">
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <div>
            <CardTitle>Profile</CardTitle>
            <CardDescription>Your account name, username, and email.</CardDescription>
          </div>
          {!isEditing && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              leftIcon={<Pencil className="h-3.5 w-3.5" />}
              onClick={handleStartEdit}
            >
              Edit
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {!isEditing ? (
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <Avatar name={user?.fullName || user?.username} size="lg" />
            <div className="min-w-0 space-y-1">
              <p className="text-base font-semibold text-[var(--text-primary)] truncate">
                {user?.fullName}
              </p>
              <p className="text-xs font-mono text-[var(--text-muted)]">
                @{user?.username}
              </p>
              <p className="inline-flex items-center gap-1.5 text-sm text-[var(--text-secondary)]">
                <Mail className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                {user?.email}
              </p>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Full Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                error={errors.fullName}
              />
              <Input
                label="Username"
                value={user?.username || ''}
                disabled
                inputClassName="font-mono opacity-70"
              />
            </div>

            <Input
              label="Email Address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={errors.email}
            />

            <div className="flex justify-end gap-2 pt-2">
              <Button type="button" variant="ghost" onClick={handleCancel}>
                Cancel
              </Button>
              <Button type="submit" isLoading={isSaving}>
                Save Changes
              </Button>
            </div>
          </form>
        )}
      </CardContent>
    </Card>
  )
}
