import { useState } from 'react'
import { KeyRound, Shield } from 'lucide-react'
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
  Modal,
} from '@/components/ui'
import { useAuth } from '@/hooks/useAuth'
import { useToast } from '@/hooks/useToast'
import { formatDate } from '@/utils/formatters'
import { changePasswordSchema } from '@/validators/auth.validator'
import { mapApiErrors, parseWithZod } from '@/validators/parseWithZod'

export function SecurityCard() {
  const { user, changePassword } = useAuth()
  const { toast } = useToast()

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [oldPassword, setOldPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [isSaving, setIsSaving] = useState(false)

  const handleClose = () => {
    setOldPassword('')
    setNewPassword('')
    setErrors({})
    setIsModalOpen(false)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const parsed = parseWithZod(changePasswordSchema, {
      oldPassword,
      newPassword,
    })

    if (!parsed.success) {
      setErrors(parsed.fieldErrors)
      return
    }

    setErrors({})
    setIsSaving(true)
    try {
      await changePassword(parsed.data)
      toast.success('Password updated')
      handleClose()
    } catch (err) {
      const apiFields = mapApiErrors(err.errors)
      setErrors(
        Object.keys(apiFields).length > 0
          ? apiFields
          : { oldPassword: err.message }
      )
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <>
      <Card className="bg-[var(--bg-surface)]/90 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-4 w-4 text-emerald-500" />
            Settings
          </CardTitle>
          <CardDescription>
            Member since {formatDate(user?.createdAt)}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/50 px-4 py-3">
            <div>
              <p className="text-sm font-medium text-[var(--text-primary)]">
                Password
              </p>
              <p className="text-xs text-[var(--text-secondary)]">
                Update your account password to keep your links secure.
              </p>
            </div>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              leftIcon={<KeyRound className="h-3.5 w-3.5" />}
              onClick={() => setIsModalOpen(true)}
            >
              Change Password
            </Button>
          </div>
        </CardContent>
      </Card>

      <Modal
        isOpen={isModalOpen}
        onClose={handleClose}
        title="Change Password"
        description="Enter your current password and choose a new one."
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Current Password"
            type="password"
            value={oldPassword}
            onChange={(e) => setOldPassword(e.target.value)}
            error={errors.oldPassword}
            autoComplete="current-password"
          />
          <Input
            label="New Password"
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            error={errors.newPassword}
            autoComplete="new-password"
          />

          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="ghost" onClick={handleClose}>
              Cancel
            </Button>
            <Button type="submit" isLoading={isSaving}>
              Update Password
            </Button>
          </div>
        </form>
      </Modal>
    </>
  )
}
