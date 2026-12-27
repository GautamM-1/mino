import { Check, Copy } from 'lucide-react'
import { Button } from '@/components/ui'
import { useCopyToClipboard } from '@/hooks/useCopyToClipboard'
import { useToast } from '@/hooks/useToast'

export function CopyButton({ text, label = 'Copy', size = 'sm', variant = 'secondary', className }) {
  const { copied, copy } = useCopyToClipboard()
  const { toast } = useToast()

  const handleCopy = async () => {
    const ok = await copy(text)
    if (ok) {
      toast.success('Copied to clipboard', text)
    } else {
      toast.error('Copy failed', 'Please copy the link manually.')
    }
  }

  return (
    <Button
      size={size}
      variant={variant}
      onClick={handleCopy}
      className={className}
      leftIcon={
        copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />
      }
    >
      {copied ? 'Copied' : label}
    </Button>
  )
}
