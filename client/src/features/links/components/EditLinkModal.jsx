import { useState } from 'react'
import { Button, Input, Modal } from '@/components/ui'
import { updateLinkSchema } from '@/validators/link.validator'
import { mapApiErrors, parseWithZod } from '@/validators/parseWithZod'

function toDateTimeLocal(isoString) {
  if (!isoString) return ''
  const date = new Date(isoString)
  if (Number.isNaN(date.getTime())) return ''
  const offset = date.getTimezoneOffset() * 60000
  return new Date(date.getTime() - offset).toISOString().slice(0, 16)
}

function EditLinkForm({ link, onClose, onSave }) {
  const [title, setTitle] = useState(link.title || '')
  const [originalUrl, setOriginalUrl] = useState(link.originalUrl || '')
  const [shortCode, setShortCode] = useState(link.shortCode || '')
  const [expiresAt, setExpiresAt] = useState(toDateTimeLocal(link.expiresAt))
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    const parsed = parseWithZod(updateLinkSchema, {
      title,
      originalUrl,
      shortCode,
      expiresAt,
    })

    if (!parsed.success) {
      setErrors(parsed.fieldErrors)
      return
    }

    setErrors({})
    setIsSubmitting(true)
    try {
      await onSave(link._id, {
        ...parsed.data,
        title: parsed.data.title || link.title,
      })
      onClose()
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
        label="Label"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        error={errors.title}
        placeholder="e.g. Architecture RFC"
      />
      <Input
        label="Destination URL"
        value={originalUrl}
        onChange={(e) => setOriginalUrl(e.target.value)}
        error={errors.originalUrl}
        placeholder="https://example.com/docs"
      />
      <Input
        label="Custom Alias"
        value={shortCode}
        onChange={(e) => setShortCode(e.target.value)}
        error={errors.shortCode}
        inputClassName="font-mono"
      />
      <Input
        label="Expires At (optional)"
        type="datetime-local"
        value={expiresAt}
        onChange={(e) => setExpiresAt(e.target.value)}
        error={errors.expiresAt}
        inputClassName="font-mono text-xs"
      />

      {errors.form && (
        <p className="text-xs font-mono text-rose-500">{errors.form}</p>
      )}

      <div className="flex justify-end gap-2 pt-2">
        <Button variant="ghost" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" isLoading={isSubmitting}>
          Save changes
        </Button>
      </div>
    </form>
  )
}

export function EditLinkModal({ link, isOpen, onClose, onSave }) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Edit Short Link"
      description="Update the destination URL, label, alias, or expiry."
    >
      {link && (
        <EditLinkForm
          key={link._id}
          link={link}
          onClose={onClose}
          onSave={onSave}
        />
      )}
    </Modal>
  )
}
