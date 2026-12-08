import { useEffect, useRef, useState } from 'react'
import { LogoMark } from './Icons'
import { animateSpring, prefersReducedMotion } from '../utils/motion'

const FILL_MS = 1300

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

export function PageLoader({ brandName, tagline, onReady, stopScroll, startScroll }) {
  const [progress, setProgress] = useState(0)
  const [panelY, setPanelY] = useState(0)
  const [contentOpacity, setContentOpacity] = useState(1)
  const [contentY, setContentY] = useState(0)
  const [done, setDone] = useState(false)
  const startTimeRef = useRef(null)

  useEffect(() => {
    if (done) return
    stopScroll()

    let rafId = 0
    let stopContentSpring = null
    let stopPanelSpring = null
    let cancelled = false

    if (prefersReducedMotion()) {
      rafId = requestAnimationFrame(() => {
        if (cancelled) return
        setProgress(100)
        setDone(true)
        onReady()
        startScroll()
      })
      return () => {
        cancelled = true
        cancelAnimationFrame(rafId)
      }
    }

    if (startTimeRef.current === null) {
      startTimeRef.current = performance.now()
    }

    function tick(now) {
      if (cancelled) return
      const t = Math.min((now - startTimeRef.current) / FILL_MS, 1)
      const val = Math.round(easeInOutCubic(t) * 100)
      setProgress(val)

      if (t < 1) {
        rafId = requestAnimationFrame(tick)
      } else {
        stopContentSpring = animateSpring({
          from: { opacity: 1, y: 0 },
          to: { opacity: 0, y: -12 },
          tension: 260,
          friction: 26,
          onUpdate: (vals) => {
            if (cancelled) return
            setContentOpacity(vals.opacity)
            setContentY(vals.y)
          },
        })

        stopPanelSpring = animateSpring({
          from: { y: 0 },
          to: { y: -100 },
          tension: 220,
          friction: 30,
          onUpdate: (vals) => {
            if (!cancelled) setPanelY(vals.y)
          },
          onComplete: () => {
            if (cancelled) return
            onReady()
            startScroll()
            setDone(true)
          },
        })
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => {
      cancelled = true
      cancelAnimationFrame(rafId)
      stopContentSpring?.()
      stopPanelSpring?.()
    }
  }, [done, onReady, startScroll, stopScroll])

  if (done) return null

  const formatted = String(progress).padStart(3, '0')

  return (
    <div
      className="page-loader"
      style={{ transform: `translateY(${panelY}%)` }}
      aria-hidden="true"
    >
      <div
        className="page-loader__center"
        style={{
          opacity: contentOpacity,
          transform: `translateY(${contentY}px)`,
        }}
      >
        <div className="page-loader__brand">
          <LogoMark className="page-loader__mark" />
          <span>{brandName}</span>
        </div>
        <p className="page-loader__tagline">{tagline}</p>
      </div>

      <div
        className="page-loader__progress"
        style={{
          opacity: contentOpacity,
          transform: `translateY(${contentY}px)`,
        }}
      >
        <div className="page-loader__track">
          <div
            className="page-loader__fill"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="page-loader__meta">
          <span>Loading</span>
          <span className="page-loader__count">{formatted}</span>
        </div>
      </div>
    </div>
  )
}
