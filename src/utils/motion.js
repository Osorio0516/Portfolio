import { useEffect, useRef, useState } from 'react'

export function prefersReducedMotion() {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function canHover() {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches
}

/**
 * Spring stepper (mass = 1) mirroring react-spring { tension, friction }.
 * Calls `onUpdate(values)` per frame until all tracks settle.
 */
export function animateSpring({
  from,
  to,
  tension = 210,
  friction = 26,
  onUpdate,
  onComplete,
}) {
  if (prefersReducedMotion()) {
    onUpdate({ ...to })
    onComplete?.()
    return () => {}
  }

  const keys = Object.keys(to)
  const pos = {}
  const vel = {}
  keys.forEach((k) => {
    pos[k] = from[k] ?? to[k]
    vel[k] = 0
  })

  let rafId = 0
  let last = performance.now()
  let cancelled = false

  function step(now) {
    if (cancelled) return
    const dt = Math.min((now - last) / 1000, 0.032) || 1 / 60
    last = now

    let settled = true
    keys.forEach((k) => {
      const target = to[k]
      const accel = tension * (target - pos[k]) - friction * vel[k]
      vel[k] += accel * dt
      pos[k] += vel[k] * dt

      if (Math.abs(target - pos[k]) > 0.001 || Math.abs(vel[k]) > 0.001) {
        settled = false
      } else {
        pos[k] = target
        vel[k] = 0
      }
    })

    onUpdate({ ...pos })

    if (settled) {
      onComplete?.()
    } else {
      rafId = requestAnimationFrame(step)
    }
  }

  rafId = requestAnimationFrame(step)
  return () => {
    cancelled = true
    cancelAnimationFrame(rafId)
  }
}

/**
 * One-shot IntersectionObserver hook for scroll-triggered reveals.
 */
export function useInViewOnce(ref, { rootMargin = '0px 0px -40px 0px', threshold = 0.08 } = {}) {
  const [visible, setVisible] = useState(
    () => typeof IntersectionObserver === 'undefined'
  )

  useEffect(() => {
    if (visible) return
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin, threshold }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [ref, visible, rootMargin, threshold])

  return visible
}

/**
 * Spring-driven hover state for desktop pointers (disabled on touch).
 */
export function useHoverSpring(active, from, to, { tension = 320, friction = 18 } = {}) {
  const [styleValues, setStyleValues] = useState(from)
  const currentRef = useRef({ ...from })

  useEffect(() => {
    if (!canHover() || prefersReducedMotion()) {
      currentRef.current = { ...from }
      return
    }

    const target = active ? to : from
    const stop = animateSpring({
      from: currentRef.current,
      to: target,
      tension,
      friction,
      onUpdate: (vals) => {
        currentRef.current = vals
        setStyleValues(vals)
      },
    })
    return stop
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, tension, friction])

  return styleValues
}
