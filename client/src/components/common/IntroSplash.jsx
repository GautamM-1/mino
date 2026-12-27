import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { STORAGE_KEYS } from '@/constants/config'

const BRAND_TEXT = '<mino/>'

function shouldShowIntro() {
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return false
    }
    return sessionStorage.getItem(STORAGE_KEYS.INTRO_SEEN) !== '1'
  } catch {
    return false
  }
}

export function IntroSplash() {
  const [visible, setVisible] = useState(shouldShowIntro)
  const [typedCount, setTypedCount] = useState(0)

  const dismiss = useCallback(() => {
    try {
      sessionStorage.setItem(STORAGE_KEYS.INTRO_SEEN, '1')
    } catch {

    }
    setVisible(false)
  }, [])

  useEffect(() => {
    if (!visible) return undefined

    const typeTimer = setInterval(() => {
      setTypedCount((prev) => {
        if (prev >= BRAND_TEXT.length) {
          clearInterval(typeTimer)
          return prev
        }
        return prev + 1
      })
    }, 95)

    const exitTimer = setTimeout(() => {
      dismiss()
    }, 1450)

    const onKeyDown = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        dismiss()
      }
    }

    window.addEventListener('keydown', onKeyDown)

    return () => {
      clearInterval(typeTimer)
      clearTimeout(exitTimer)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [visible, dismiss])

  const shown = BRAND_TEXT.slice(0, typedCount)

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="mino-intro-splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -18, filter: 'blur(6px)' }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          onClick={dismiss}
          role="presentation"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[var(--bg-canvas)] cursor-pointer select-none"
        >
          <div className="relative flex flex-col items-center gap-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="flex items-center font-mono text-4xl sm:text-6xl font-bold tracking-tight text-[var(--text-primary)]"
            >
              <span>
                {shown.split('').map((ch, i) => {
                  const isBracket = ch === '<' || ch === '/' || ch === '>'
                  return (
                    <span
                      key={`${ch}-${i}`}
                      className={
                        isBracket ? 'text-emerald-500' : 'text-[var(--text-primary)]'
                      }
                    >
                      {ch}
                    </span>
                  )
                })}
              </span>
              <motion.span
                animate={{ opacity: [1, 1, 0, 0] }}
                transition={{ duration: 0.65, repeat: Infinity, ease: 'linear' }}
                className="ml-1 inline-block h-[0.95em] w-[3px] sm:w-[4px] bg-emerald-500 align-middle"
              />
            </motion.div>

            <div className="h-[2px] w-44 overflow-hidden rounded-full bg-[var(--border-subtle)]">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: 'left' }}
                className="h-full w-full bg-emerald-500"
              />
            </div>

            <span className="font-mono text-[11px] text-[var(--text-muted)] tracking-wider">
              click or press esc to skip
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
