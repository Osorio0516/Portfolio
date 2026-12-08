import { useEffect, useState } from 'react'
import { CloseIcon, LogoMark } from './Icons'
import { PillButton } from './Primitives'
import { animateSpring, prefersReducedMotion } from '../utils/motion'

export function NavMenu({
  open,
  brandName,
  navItems,
  liveTime,
  onClose,
  onNavigate,
  onOpenModal,
  stopScroll,
  startScroll,
}) {
  const [mounted, setMounted] = useState(open)
  const [opacity, setOpacity] = useState(0)
  const [entered, setEntered] = useState(false)

  if (open && !mounted) {
    setMounted(true)
  }

  useEffect(() => {
    if (open) {
      stopScroll()
      const stop = animateSpring({
        from: { opacity: 0 },
        to: { opacity: 1 },
        tension: 280,
        friction: 32,
        onUpdate: (vals) => setOpacity(vals.opacity),
      })
      const raf = requestAnimationFrame(() => setEntered(true))
      return () => {
        stop()
        cancelAnimationFrame(raf)
      }
    } else if (mounted) {
      const raf = requestAnimationFrame(() => setEntered(false))
      const stop = animateSpring({
        from: { opacity: 1 },
        to: { opacity: 0 },
        tension: 280,
        friction: 32,
        onUpdate: (vals) => setOpacity(vals.opacity),
        onComplete: () => {
          setMounted(false)
          startScroll()
        },
      })
      return () => {
        cancelAnimationFrame(raf)
        stop()
      }
    }
  }, [open, mounted, stopScroll, startScroll])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  if (!mounted) return null

  return (
    <div
      className="nav-overlay"
      style={{ opacity }}
      role="dialog"
      aria-modal="true"
      aria-label="Navigation menu"
    >
      <div className="shell nav-overlay__top">
        <div className="nav-overlay__brand">
          <LogoMark className="nav-overlay__mark" />
          <span>{brandName}</span>
        </div>

        <button type="button" className="nav-overlay__close" onClick={onClose}>
          <CloseIcon style={{ fontSize: '0.875rem' }} />
          <span>Close</span>
        </button>
      </div>

      <nav className="shell nav-overlay__body" aria-label="Overlay navigation">
        <ul className="nav-overlay__list">
          {navItems.map((item, idx) => (
            <li key={item.label}>
              <button
                type="button"
                className={`nav-overlay__item ${entered ? 'is-entered' : ''}`}
                style={{
                  transitionDelay: prefersReducedMotion()
                    ? '0ms'
                    : `${idx * 45 + 80}ms`,
                }}
                onClick={() => {
                  onClose()
                  if (item.isModal) {
                    window.setTimeout(() => onOpenModal(), 160)
                  } else {
                    window.setTimeout(() => onNavigate(item.target), 120)
                  }
                }}
              >
                <span className="nav-overlay__idx">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="nav-overlay__label">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="shell nav-overlay__bottom">
        <span>{liveTime ? `Local time — ${liveTime}` : 'Local time'}</span>
        <button
          type="button"
          className="nav-overlay__cta"
          onClick={() => {
            onClose()
            window.setTimeout(() => onOpenModal(), 160)
          }}
        >
          Get in touch →
        </button>
      </div>
    </div>
  )
}

export function RequestModal({ open, onClose, stopScroll, startScroll }) {
  const [mounted, setMounted] = useState(open)
  const [anim, setAnim] = useState({ opacity: 0, y: 28 })
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', project: '' })

  if (open && !mounted) {
    setMounted(true)
  }

  useEffect(() => {
    if (open) {
      stopScroll()
      const stop = animateSpring({
        from: { opacity: 0, y: 28 },
        to: { opacity: 1, y: 0 },
        tension: 260,
        friction: 30,
        onUpdate: (vals) => setAnim(vals),
      })
      return stop
    } else if (mounted) {
      const stop = animateSpring({
        from: { opacity: 1, y: 0 },
        to: { opacity: 0, y: 18 },
        tension: 260,
        friction: 30,
        onUpdate: (vals) => setAnim(vals),
        onComplete: () => {
          setMounted(false)
          startScroll()
          window.setTimeout(() => {
            setSubmitted(false)
            setSubmitting(false)
            setForm({ name: '', email: '', project: '' })
          }, 300)
        },
      })
      return stop
    }
  }, [open, mounted, stopScroll, startScroll])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  if (!mounted) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    if (submitting) return
    setSubmitting(true)
    window.setTimeout(() => {
      setSubmitting(false)
      setSubmitted(true)
    }, 450)
  }

  return (
    <div
      className="modal-backdrop"
      style={{ opacity: anim.opacity }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="request-modal-title"
      onClick={onClose}
    >
      <div
        className="modal-panel"
        style={{
          opacity: anim.opacity,
          transform: `translateY(${anim.y}px)`,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close modal"
        >
          <CloseIcon style={{ fontSize: '1rem' }} />
        </button>

        {!submitted ? (
          <>
            <div className="modal-header">
              <div className="modal-eyebrow">
                <span className="modal-eyebrow__dot" aria-hidden="true" />
                <span>Get in touch</span>
              </div>
              <h2 id="request-modal-title" className="modal-title">
                Tell me what you&apos;re building.
              </h2>
            </div>

            <form className="modal-form" onSubmit={handleSubmit}>
              <label className="modal-field">
                <span className="modal-field__label">Name</span>
                <input
                  type="text"
                  required
                  placeholder="Carlos Miguel Osorio"
                  className="modal-field__input"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </label>

              <label className="modal-field">
                <span className="modal-field__label">Email</span>
                <input
                  type="email"
                  required
                  placeholder="you@company.com"
                  className="modal-field__input"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </label>

              <label className="modal-field">
                <span className="modal-field__label">Message</span>
                <textarea
                  rows={4}
                  required
                  placeholder="A few words about your project, idea, or opportunity."
                  className="modal-field__input modal-field__textarea"
                  value={form.project}
                  onChange={(e) =>
                    setForm({ ...form, project: e.target.value })
                  }
                />
              </label>

              <div className="modal-footer">
                <span className="modal-note">
                  I reply within a couple of days.
                </span>
                <PillButton
                  type="submit"
                  variant="dark"
                  withArrow
                  arrow="up-right"
                  disabled={submitting}
                >
                  {submitting ? 'Sending…' : 'Send message'}
                </PillButton>
              </div>
            </form>
          </>
        ) : (
          <div className="modal-success">
            <div className="modal-success__badge">
              <LogoMark />
            </div>
            <h2 id="request-modal-title" className="modal-success__title">
              Message received
            </h2>
            <p className="modal-success__desc">
              Thanks for reaching out — I&apos;ll get back to you within a
              couple of days.
            </p>
            <PillButton variant="dark" onClick={onClose}>
              Close
            </PillButton>
          </div>
        )}
      </div>
    </div>
  )
}
