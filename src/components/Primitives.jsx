import { useRef, useState } from 'react'
import { ArrowRightIcon, ArrowUpRightIcon } from './Icons'
import { canHover, prefersReducedMotion, useHoverSpring, useInViewOnce } from '../utils/motion'

export function Eyebrow({
  children,
  tone = 'dark',
  pill = false,
  className = '',
}) {
  return (
    <span
      className={`eyebrow eyebrow--${tone} ${pill ? 'eyebrow--pill' : ''} ${className}`}
    >
      <span className="eyebrow__dot" aria-hidden="true" />
      <span>{children}</span>
    </span>
  )
}

export function PillButton({
  children,
  variant = 'dark',
  withArrow = false,
  arrow = 'right',
  href,
  onClick,
  type = 'button',
  disabled = false,
  className = '',
}) {
  const [hovered, setHovered] = useState(false)

  const scaleSpring = useHoverSpring(hovered, { scale: 1 }, { scale: 1.04 }, {
    tension: 320,
    friction: 18,
  })

  const arrowTarget =
    arrow === 'up-right' ? { x: 2, y: -2 } : { x: 3, y: 0 }
  const arrowSpring = useHoverSpring(hovered, { x: 0, y: 0 }, arrowTarget, {
    tension: 320,
    friction: 18,
  })

  const ArrowIcon = arrow === 'up-right' ? ArrowUpRightIcon : ArrowRightIcon

  const inner = (
    <span
      className={`pill-btn pill-btn--${variant} ${
        withArrow ? 'pill-btn--arrow' : 'pill-btn--plain'
      }`}
      style={{
        transform: `scale(${scaleSpring.scale})`,
        display: 'inline-flex',
      }}
    >
      <span>{children}</span>
      {withArrow && (
        <span className="pill-btn__badge" aria-hidden="true">
          <ArrowIcon
            style={{
              transform: `translate(${arrowSpring.x}px, ${arrowSpring.y}px)`,
            }}
          />
        </span>
      )}
    </span>
  )

  const hoverProps = {
    onMouseEnter: () => canHover() && setHovered(true),
    onMouseLeave: () => setHovered(false),
  }

  if (href) {
    return (
      <a href={href} onClick={onClick} className={`pill-btn-wrap ${className}`} {...hoverProps}>
        {inner}
      </a>
    )
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`pill-btn-wrap ${className}`}
      {...hoverProps}
    >
      {inner}
    </button>
  )
}

export function TagChip({ children, className = '' }) {
  return <span className={`tag-chip ${className}`}>{children}</span>
}

export function AnimatedLink({
  children,
  href = '#',
  onClick,
  maxShift = 4,
  baseOpacity = 0.65,
  className = '',
}) {
  const [hovered, setHovered] = useState(false)
  const spring = useHoverSpring(
    hovered,
    { x: 0, opacity: baseOpacity },
    { x: maxShift, opacity: 1 },
    { tension: 320, friction: 22 }
  )

  return (
    <a
      href={href}
      onClick={onClick}
      className={className}
      style={{ display: 'inline-flex' }}
      onMouseEnter={() => canHover() && setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <span
        style={{
          display: 'inline-block',
          transform: `translateX(${spring.x}px)`,
          opacity: spring.opacity,
        }}
      >
        {children}
      </span>
    </a>
  )
}

export function RevealBlock({
  children,
  ready = true,
  useScroll = true,
  delay = 0,
  y = 14,
  scale = 1,
  targetOpacity = 1,
  duration = 700,
  easing = 'cubic-bezier(0.22, 1, 0.36, 1)',
  className = '',
  style = {},
  as: Tag = 'div',
}) {
  const ref = useRef(null)
  const inView = useInViewOnce(ref)
  const show = ready && (useScroll ? inView : true)
  const reduced = prefersReducedMotion()

  return (
    <Tag
      ref={ref}
      className={className}
      style={{
        ...style,
        opacity: show || reduced ? targetOpacity : 0,
        transform:
          show || reduced
            ? 'translateY(0px) scale(1)'
            : `translateY(${y}px) scale(${scale})`,
        transition: reduced
          ? 'none'
          : `opacity ${duration}ms ${easing} ${delay}ms, transform ${duration}ms ${easing} ${delay}ms`,
        willChange: show ? 'auto' : 'opacity, transform',
      }}
    >
      {children}
    </Tag>
  )
}

export function LineReveal({
  lines,
  ready = true,
  useScroll = true,
  delay = 0,
  lineStagger = 120,
  className = '',
  as: Tag = 'h2',
}) {
  const ref = useRef(null)
  const inView = useInViewOnce(ref)
  const show = ready && (useScroll ? inView : true)

  return (
    <Tag ref={ref} className={className}>
      {lines.map((line, i) => (
        <span key={i} className="line-clip">
          <span
            className={`line-inner ${show ? 'is-revealed' : ''}`}
            style={{ transitionDelay: `${delay + i * lineStagger}ms` }}
          >
            {line}
          </span>
        </span>
      ))}
    </Tag>
  )
}

export function WordReveal({
  segments,
  ready = true,
  delay = 0,
  wordStagger = 35,
  className = '',
  as: Tag = 'h2',
}) {
  const ref = useRef(null)
  const inView = useInViewOnce(ref)
  const show = ready && inView

  let wordCounter = 0

  return (
    <Tag ref={ref} className={className}>
      {segments.map((seg, segIdx) => {
        const words = seg.text.trim().split(/\s+/)
        return (
          <span key={segIdx} className={seg.className || ''}>
            {words.map((word, wIdx) => {
              const idx = wordCounter++
              return (
                <span key={`${segIdx}-${wIdx}`}>
                  <span
                    className={`word-reveal ${show ? 'is-revealed' : ''}`}
                    style={{ transitionDelay: `${delay + idx * wordStagger}ms` }}
                  >
                    {word}
                  </span>
                  {' '}
                </span>
              )
            })}
          </span>
        )
      })}
    </Tag>
  )
}
