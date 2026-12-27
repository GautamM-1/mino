import { useCallback, useState } from 'react'

export function useCopyToClipboard(resetDelay = 1800) {
  const [copied, setCopied] = useState(false)

  const copy = useCallback(
    async (text) => {
      if (!text) return false
      try {
        await navigator.clipboard.writeText(text)
        setCopied(true)
        setTimeout(() => setCopied(false), resetDelay)
        return true
      } catch {
        return false
      }
    },
    [resetDelay]
  )

  return { copied, copy }
}
