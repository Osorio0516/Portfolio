import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../utils/motion'

const BRUSH_RADIUS = 143
const DECAY = 0.016
const FADE_FRAMES = 120

/**
 * Full-bleed before/after image canvas with liquid cursor reveal.
 * - `beforeSrc`: always-visible base image (Miku by default)
 * - `afterSrc`: cursor-revealed image painted along pointer trail (Teto)
 */
export function LiquidReveal({
  beforeSrc,
  beforeAlt,
  afterSrc,
}) {
  const containerRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    if (prefersReducedMotion()) return

    const container = containerRef.current
    const canvas = canvasRef.current
    if (!container || !canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const coverCanvas = document.createElement('canvas')
    const coverCtx = coverCanvas.getContext('2d')
    const brushCanvas = document.createElement('canvas')
    const brushCtx = brushCanvas.getContext('2d')
    if (!coverCtx || !brushCtx) return

    let width = 0
    let height = 0
    let dpr = 1
    let radius = BRUSH_RADIUS
    let diameter = Math.ceil(radius * 2)
    let afterImg = null
    let afterLoaded = false

    const points = []
    let lastPoint = null
    let idle = 0
    let rafId = 0

    function drawCover() {
      if (!afterLoaded || !afterImg || width === 0 || height === 0) return
      const iw = afterImg.naturalWidth || afterImg.width
      const ih = afterImg.naturalHeight || afterImg.height
      if (!iw || !ih) return

      const scale = Math.max(width / iw, height / ih)
      const dw = iw * scale
      const dh = ih * scale
      const dx = (width - dw) / 2
      const dy = (height - dh) / 2

      coverCtx.clearRect(0, 0, width, height)
      coverCtx.drawImage(afterImg, dx, dy, dw, dh)
    }

    function measure() {
      const rect = container.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = Math.max(1, Math.round(rect.width * dpr))
      height = Math.max(1, Math.round(rect.height * dpr))

      canvas.width = width
      canvas.height = height
      coverCanvas.width = width
      coverCanvas.height = height

      radius = BRUSH_RADIUS * dpr
      diameter = Math.ceil(radius * 2)
      brushCanvas.width = diameter
      brushCanvas.height = diameter

      drawCover()
    }

    function stamp(x, y) {
      if (!afterLoaded) return
      const half = diameter / 2
      const sx = x - half
      const sy = y - half

      brushCtx.clearRect(0, 0, diameter, diameter)
      brushCtx.globalCompositeOperation = 'source-over'

      const grad = brushCtx.createRadialGradient(half, half, 0, half, half, radius)
      grad.addColorStop(0, 'rgba(255, 255, 255, 1)')
      grad.addColorStop(0.55, 'rgba(255, 255, 255, 0.82)')
      grad.addColorStop(1, 'rgba(255, 255, 255, 0)')

      brushCtx.fillStyle = grad
      brushCtx.fillRect(0, 0, diameter, diameter)

      brushCtx.globalCompositeOperation = 'source-in'
      brushCtx.drawImage(
        coverCanvas,
        sx,
        sy,
        diameter,
        diameter,
        0,
        0,
        diameter,
        diameter
      )

      ctx.globalCompositeOperation = 'source-over'
      ctx.drawImage(brushCanvas, sx, sy)
    }

    function tick() {
      const drawing = points.length > 0
      if (drawing) {
        idle = 0
      } else {
        idle += 1
      }

      if (idle <= FADE_FRAMES) {
        const fade = drawing ? DECAY : Math.min(DECAY + idle * 0.004, 0.5)
        ctx.globalCompositeOperation = 'destination-out'
        ctx.fillStyle = `rgba(0, 0, 0, ${fade})`
        ctx.fillRect(0, 0, width, height)

        if (drawing) {
          for (let i = 0; i < points.length; i++) {
            stamp(points[i].x, points[i].y)
          }
          points.length = 0
        }

        if (idle === FADE_FRAMES) {
          ctx.clearRect(0, 0, width, height)
        }
      }

      rafId = requestAnimationFrame(tick)
    }

    function handlePointerMove(e) {
      const rect = container.getBoundingClientRect()
      const x = (e.clientX - rect.left) * dpr
      const y = (e.clientY - rect.top) * dpr

      if (
        x < -radius ||
        y < -radius ||
        x > width + radius ||
        y > height + radius
      ) {
        lastPoint = null
        return
      }

      if (lastPoint) {
        const dx = x - lastPoint.x
        const dy = y - lastPoint.y
        const dist = Math.hypot(dx, dy)
        const step = Math.max(radius * 0.3, 1)
        const n = Math.min(Math.ceil(dist / step), 60)
        for (let i = 1; i <= n; i++) {
          const t = i / n
          points.push({ x: lastPoint.x + dx * t, y: lastPoint.y + dy * t })
        }
      } else {
        points.push({ x, y })
      }

      lastPoint = { x, y }
    }

    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => {
      afterImg = img
      afterLoaded = true
      drawCover()
    }
    img.src = afterSrc

    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(container)

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      ro.disconnect()
      window.removeEventListener('pointermove', handlePointerMove)
    }
  }, [afterSrc])

  return (
    <div ref={containerRef} className="liquid-reveal">
      <img
        src={beforeSrc}
        alt={beforeAlt}
        className="liquid-reveal__img"
        decoding="async"
        fetchPriority="high"
      />
      <canvas ref={canvasRef} aria-hidden="true" className="liquid-reveal__canvas" />
    </div>
  )
}
