import { useEffect, useRef } from 'react'

const asciiRamp = ' .:-=+*#%@'

export default function DitherBackground() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let width = 0, height = 0, frame = 0, last = 0, time = 0
    let onscreen = true
    let pointer: { x: number; y: number } | null = null
    let ink = ''
    const animated = () => !motion.matches && onscreen && !document.hidden
    const draw = () => {
      if (!width || !height) return
      ctx.clearRect(0, 0, width, height)
      ctx.fillStyle = ink
      const cell = 20
      ctx.font = '500 13px "Geist Mono Variable", ui-monospace, monospace'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      for (let y = 0; y < height / cell; y++) {
        for (let x = 0; x < width / cell; x++) {
          const px = x * cell + cell / 2, py = y * cell + cell / 2
          let lum = Math.pow((Math.sin(x * .17 + time * .16) + Math.sin(y * .32 - time * .12) + Math.sin((x + y) * .13 + time * .1) + Math.sin(Math.hypot(x - 25, y - 8) * .22 - time * .18)) / 8 + .5, 1.7)
          if (pointer && animated()) lum = Math.min(1, lum + Math.exp(-((px - pointer.x) ** 2 + (py - pointer.y) ** 2) / 6400) * .25)
          const glyph = asciiRamp[Math.floor(lum * (asciiRamp.length - 1))]
          if (glyph !== ' ') {
            ctx.globalAlpha = .55 + lum * .45
            ctx.fillText(glyph, px, py)
          }
        }
      }
      ctx.globalAlpha = 1
    }
    const loop = (now: number) => {
      frame = 0
      if (!animated()) return
      if (now - last >= 50) {
        if (last) time += Math.min((now - last) / 1000, .1)
        last = now
        draw()
      }
      frame = requestAnimationFrame(loop)
    }
    const sync = () => {
      cancelAnimationFrame(frame)
      frame = 0
      last = 0
      pointer = null
      ink = getComputedStyle(canvas).color
      if (!animated()) time = 0
      draw()
      if (animated()) frame = requestAnimationFrame(loop)
    }
    const resize = new ResizeObserver(() => {
      const rect = canvas.getBoundingClientRect()
      width = rect.width; height = rect.height
      const dpr = Math.min(devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      sync()
    })
    const intersection = new IntersectionObserver(([entry]) => { onscreen = entry.isIntersecting; sync() })
    const theme = new MutationObserver(sync)
    const move = (event: PointerEvent) => {
      if (!animated()) return
      const rect = canvas.getBoundingClientRect()
      pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top }
    }
    const leave = () => { pointer = null }
    resize.observe(canvas); intersection.observe(canvas)
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class'] })
    motion.addEventListener('change', sync)
    document.addEventListener('visibilitychange', sync)
    canvas.addEventListener('pointermove', move); canvas.addEventListener('pointerleave', leave)
    return () => {
      cancelAnimationFrame(frame); resize.disconnect(); intersection.disconnect(); theme.disconnect()
      motion.removeEventListener('change', sync)
      document.removeEventListener('visibilitychange', sync)
      canvas.removeEventListener('pointermove', move); canvas.removeEventListener('pointerleave', leave)
    }
  }, [])
  return <div className="dither-band" aria-hidden="true"><canvas ref={ref} /></div>
}


