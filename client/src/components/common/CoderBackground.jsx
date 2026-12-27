import { useEffect, useRef } from 'react'

const TOKENS = ['01', '10', '/>', '::', '->', '0x', 'fn', '{}', '[]', '//', '302', 'GET']

export function CoderBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (mediaQuery.matches) return undefined

    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    let rafId = null
    let width = 0
    let height = 0
    let columns = []

    const init = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const count = Math.max(12, Math.floor(width / 82))
      columns = Array.from({ length: count }, (_, idx) => ({
        x: idx * (width / count) + Math.random() * 24,
        y: Math.random() * height,
        speed: 0.22 + Math.random() * 0.42,
        token: TOKENS[Math.floor(Math.random() * TOKENS.length)],
        opacity: 0.05 + Math.random() * 0.09,
        size: 11 + Math.floor(Math.random() * 3),
        changeAt: 120 + Math.floor(Math.random() * 200),
        tick: 0,
      }))
    }

    const draw = () => {
      if (document.hidden) {
        rafId = requestAnimationFrame(draw)
        return
      }

      const isDark = document.documentElement.classList.contains('dark')
      ctx.clearRect(0, 0, width, height)

      ctx.textBaseline = 'top'
      for (const col of columns) {
        col.y += col.speed
        col.tick += 1
        if (col.tick >= col.changeAt) {
          col.tick = 0
          col.token = TOKENS[Math.floor(Math.random() * TOKENS.length)]
        }
        if (col.y > height + 30) {
          col.y = -30
          col.token = TOKENS[Math.floor(Math.random() * TOKENS.length)]
        }

        ctx.font = `500 ${col.size}px "JetBrains Mono", ui-monospace, monospace`
        ctx.fillStyle = isDark
          ? `rgba(16, 185, 129, ${col.opacity})`
          : `rgba(5, 150, 105, ${col.opacity * 0.85})`
        ctx.fillText(col.token, col.x, col.y)
      }

      rafId = requestAnimationFrame(draw)
    }

    init()
    rafId = requestAnimationFrame(draw)
    window.addEventListener('resize', init)

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener('resize', init)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  )
}
