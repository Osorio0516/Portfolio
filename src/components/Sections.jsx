import { useEffect, useRef, useState } from 'react'
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CircleDotIcon,
  CloseIcon,
  GlobeIcon,
  LogoMark,
  MenuGridIcon,
  StarIcon,
} from './Icons'
import { HeroModelStage } from './HeroModelStage'
import {
  AnimatedLink,
  Eyebrow,
  LineReveal,
  PillButton,
  RevealBlock,
  TagChip,
  WordReveal,
} from './Primitives'
import {
  animateSpring,
  canHover,
  prefersReducedMotion,
  useHoverSpring,
  useInViewOnce,
} from '../utils/motion'

function HeaderNavItem({ item, index, onNavigate, onOpenModal }) {
  const [hovered, setHovered] = useState(false)
  const spring = useHoverSpring(
    hovered,
    { y: 0, opacity: 0.8 },
    { y: -2, opacity: 1 },
    { tension: 320, friction: 22 }
  )

  return (
    <li>
      <button
        type="button"
        aria-current={index === 0 ? 'page' : undefined}
        onMouseEnter={() => canHover() && setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onClick={() =>
          item.isModal ? onOpenModal() : onNavigate(item.target)
        }
        className="header-nav__item"
        style={{
          transform: `translateY(${spring.y}px)`,
          opacity: spring.opacity,
        }}
      >
        <span>{item.label}</span>
        {item.hasCaret && (
          <span className="header-nav__caret" aria-hidden="true">
            ▾
          </span>
        )}
      </button>
    </li>
  )
}

export function Header({
  brandName,
  navItems,
  ready,
  clock,
  onNavigate,
  onOpenMenu,
  onOpenModal,
}) {
  const [logoHover, setLogoHover] = useState(false)
  const [menuHover, setMenuHover] = useState(false)

  const logoSpring = useHoverSpring(
    logoHover,
    { scale: 1 },
    { scale: 1.04 },
    { tension: 320, friction: 18 }
  )
  const menuSpring = useHoverSpring(
    menuHover,
    { scale: 1 },
    { scale: 1.05 },
    { tension: 320, friction: 18 }
  )

  return (
    <header className="site-header">
      <RevealBlock
        ready={ready}
        useScroll={false}
        delay={150}
        y={-14}
        duration={680}
        className="shell site-header__inner"
      >
        <button
          type="button"
          className="brand-btn"
          onClick={() => onNavigate('home')}
          onMouseEnter={() => canHover() && setLogoHover(true)}
          onMouseLeave={() => setLogoHover(false)}
        >
          <span
            className="brand-btn__inner"
            style={{ transform: `scale(${logoSpring.scale})` }}
          >
            <LogoMark className="brand-btn__mark" />
            <span>{brandName}</span>
          </span>
        </button>

        <nav className="header-nav" aria-label="Primary">
          <ul className="header-nav__list">
            {navItems.map((item, i) => (
              <HeaderNavItem
                key={item.label}
                item={item}
                index={i}
                onNavigate={onNavigate}
                onOpenModal={onOpenModal}
              />
            ))}
          </ul>
        </nav>

        <div className="header-right">
          <div className="clock-chip">
            <span className="clock-chip__label">Local time</span>
            <span className="clock-chip__time">{clock.time}</span>
            <span className="clock-chip__dot" aria-hidden="true">
              •
            </span>
            <span className="clock-chip__date">{clock.date}</span>
          </div>

          <button
            type="button"
            className="menu-btn"
            onClick={onOpenMenu}
            onMouseEnter={() => canHover() && setMenuHover(true)}
            onMouseLeave={() => setMenuHover(false)}
            aria-label="Open menu"
          >
            <span
              className="menu-btn__inner"
              style={{ transform: `scale(${menuSpring.scale})` }}
            >
              <MenuGridIcon className="menu-btn__icon" />
              <span className="menu-btn__label">Menu</span>
            </span>
          </button>
        </div>
      </RevealBlock>
    </header>
  )
}

function HeroCard({ items, ready }) {
  const [index, setIndex] = useState(0)
  const [slideAnim, setSlideAnim] = useState({ y: 0, opacity: 1 })
  const stopRef = useRef(null)

  const stepCarousel = (dir) => {
    const nextIdx = (index + dir + items.length) % items.length
    if (prefersReducedMotion()) {
      setIndex(nextIdx)
      return
    }

    stopRef.current?.()
    stopRef.current = animateSpring({
      from: { y: 0, opacity: 1 },
      to: { y: dir > 0 ? -14 : 14, opacity: 0 },
      tension: 300,
      friction: 28,
      onUpdate: (vals) => setSlideAnim(vals),
      onComplete: () => {
        setIndex(nextIdx)
        stopRef.current = animateSpring({
          from: { y: dir > 0 ? 14 : -14, opacity: 0 },
          to: { y: 0, opacity: 1 },
          tension: 300,
          friction: 28,
          onUpdate: (vals) => setSlideAnim(vals),
        })
      },
    })
  }

  const active = items[index]

  return (
    <RevealBlock
      ready={ready}
      useScroll={false}
      delay={400}
      y={16}
      scale={0.96}
      duration={760}
      className="hero-card"
    >
      <div
        className="hero-card__row"
        onClick={() => stepCarousel(1)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            stepCarousel(1)
          }
        }}
        aria-label="Cycle highlight card"
      >
        <div className="hero-card__tile">
          <LogoMark className="hero-card__mark" />
        </div>

        <div className="hero-card__panel">
          <div className="hero-card__slot">
            <div
              className="hero-card__slide"
              style={{
                opacity: slideAnim.opacity,
                transform: `translateY(${slideAnim.y}px)`,
              }}
            >
              <span className="hero-card__caption">{active.caption}</span>
              <span className="hero-card__title">{active.title}</span>
            </div>
          </div>

          <div
            className="hero-card__controls"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="hero-card__dots" aria-hidden="true">
              {items.map((item, i) => (
                <span
                  key={item.title}
                  className={`hero-card__dot ${i === index ? 'is-active' : ''}`}
                />
              ))}
            </div>

            <div className="hero-card__nav">
              <button
                type="button"
                className="hero-card__arrow-btn hero-card__arrow-btn--prev"
                onClick={() => stepCarousel(-1)}
                aria-label="Previous highlight"
              >
                <ArrowRightIcon />
              </button>
              <button
                type="button"
                className="hero-card__arrow-btn"
                onClick={() => stepCarousel(1)}
                aria-label="Next highlight"
              >
                <ArrowRightIcon />
              </button>
            </div>
          </div>
        </div>
      </div>
    </RevealBlock>
  )
}

function PartnerItem({ name }) {
  const [hovered, setHovered] = useState(false)
  const spring = useHoverSpring(
    hovered,
    { y: 0, opacity: 0.7 },
    { y: -2, opacity: 1 },
    { tension: 320, friction: 20 }
  )

  return (
    <span
      className="partners__item"
      style={{
        transform: `translateY(${spring.y}px)`,
        opacity: spring.opacity,
      }}
      onMouseEnter={() => canHover() && setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <CircleDotIcon className="partners__icon" />
      <span>{name}</span>
    </span>
  )
}

export function Hero({ data, ready, onNavigate, onOpenModal }) {
  return (
    <section id="home" className="hero">
      <HeroModelStage
        defaultModel={data.media.defaultModel}
        hoverModel={data.media.hoverModel}
      />

      <div className="hero__vignette" aria-hidden="true" />

      <RevealBlock
        ready={ready}
        useScroll={false}
        delay={300}
        y={20}
        targetOpacity={0.4}
        duration={950}
        className="hero__watermark"
        aria-hidden="true"
      >
        {data.watermark}
      </RevealBlock>

      <div className="shell hero__grid">
        <div className="hero__left">
          <RevealBlock ready={ready} useScroll={false} delay={200} y={10}>
            <Eyebrow tone="dark">{data.eyebrow}</Eyebrow>
          </RevealBlock>

          <LineReveal
            as="h1"
            lines={data.headlineLines}
            ready={ready}
            useScroll={false}
            delay={250}
            lineStagger={120}
            className="hero__title"
          />

          <RevealBlock
            ready={ready}
            useScroll={false}
            delay={650}
            y={12}
            className="hero__rating"
          >
            <span className="hero__stars" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <StarIcon key={i} />
              ))}
            </span>
            <span className="hero__rating-text">{data.ratingText}</span>
          </RevealBlock>

          <RevealBlock
            ready={ready}
            useScroll={false}
            delay={750}
            y={12}
            className="hero__ctas"
          >
            <PillButton
              variant="dark"
              withArrow
              arrow="right"
              onClick={onOpenModal}
            >
              {data.primaryCta}
            </PillButton>
            <PillButton
              variant="outline"
              onClick={() => onNavigate('works')}
            >
              {data.secondaryCta}
            </PillButton>
          </RevealBlock>
        </div>

        <div className="hero__right">
          <HeroCard items={data.carousel} ready={ready} />

          <RevealBlock
            ready={ready}
            useScroll={false}
            delay={550}
            y={14}
            duration={760}
            className="partners"
          >
            <div className="partners__label">{data.partnersTitle}</div>
            <div className="partners__grid">
              {data.partners.map((partner) => (
                <PartnerItem key={partner} name={partner} />
              ))}
            </div>
          </RevealBlock>
        </div>
      </div>

      <RevealBlock
        ready={ready}
        useScroll={false}
        delay={900}
        y={0}
        className="shell hero__status-bar"
      >
        <span>{data.footerLeft}</span>
        <span className="hero__status-center">{data.footerCenter}</span>
        <span className="hero__scroll-hint">
          <span>{data.footerRight}</span>
          <span aria-hidden="true">↓</span>
        </span>
      </RevealBlock>
    </section>
  )
}

function SocialChip({ item, onOpenModal }) {
  const [hovered, setHovered] = useState(false)
  const spring = useHoverSpring(
    hovered,
    { scale: 1 },
    { scale: 1.18 },
    { tension: 320, friction: 16 }
  )

  return (
    <a
      href={item.href}
      aria-label={item.label}
      className={`social-chip ${
        item.primary ? 'social-chip--primary' : 'social-chip--secondary'
      }`}
      onClick={(e) => {
        if (item.href === '#contact') {
          e.preventDefault()
          onOpenModal()
        }
      }}
      onMouseEnter={() => canHover() && setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <span
        style={{
          display: 'inline-grid',
          placeItems: 'center',
          transform: `scale(${spring.scale})`,
        }}
      >
        {item.kind === 'x' ? <CloseIcon /> : <CircleDotIcon />}
      </span>
    </a>
  )
}

export function About({ data, onNavigate, onOpenModal }) {
  return (
    <section id="about" className="about-section">
      <div className="shell about__grid">
        <div className="about__globe-block">
          <GlobeIcon className="about__globe-bg" />
          <div className="about__eyebrow">
            <Eyebrow tone="dark">{data.eyebrow}</Eyebrow>
          </div>
          <RevealBlock y={12} className="about__globe-caption">
            <GlobeIcon className="about__globe-icon" />
            <span className="about__globe-text">{data.globeCaption}</span>
          </RevealBlock>
        </div>

        <div className="about__right">
          <WordReveal
            as="h2"
            wordStagger={35}
            className="about__statement"
            segments={[
              { text: data.statementLead },
              { text: data.statementMuted, className: 'about__statement-muted' },
            ]}
          />

          <RevealBlock delay={200} y={12} className="about__footer">
            <div className="about__social-wrap">
              <span className="about__social-label">{data.socialLabel}</span>
              <div className="about__social-row">
                {data.socials.map((soc) => (
                  <SocialChip
                    key={soc.label}
                    item={soc}
                    onOpenModal={onOpenModal}
                  />
                ))}
              </div>
            </div>

            <PillButton
              variant="outline"
              withArrow
              arrow="right"
              href="#about"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('about')
              }}
            >
              {data.ctaLabel}
            </PillButton>
          </RevealBlock>
        </div>
      </div>
    </section>
  )
}

function CreateTile({ item, index }) {
  const [hovered, setHovered] = useState(false)
  const spring = useHoverSpring(
    hovered,
    { scale: 1 },
    { scale: 1.03 },
    { tension: 300, friction: 18 }
  )

  return (
    <RevealBlock
      as="li"
      delay={index * 120}
      y={28}
      duration={740}
      className="create-band__item"
    >
      <div
        className={`create-tile create-tile--${item.variant}`}
        style={{ transform: `scale(${spring.scale})` }}
        onMouseEnter={() => canHover() && setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {item.arrow ? (
          <ArrowRightIcon className="create-tile__arrow" />
        ) : (
          <span>{item.text}</span>
        )}
      </div>
    </RevealBlock>
  )
}

export function CreateBand({ items }) {
  return (
    <section className="create-band" aria-label="Introduction band">
      <ul className="shell create-band__list">
        {items.map((item, idx) => (
          <CreateTile key={idx} item={item} index={idx} />
        ))}
      </ul>
    </section>
  )
}

function PortfolioCard({ item, index, onOpenModal }) {
  const [hovered, setHovered] = useState(false)
  const cardSpring = useHoverSpring(
    hovered,
    { y: 0, scale: 1 },
    { y: -8, scale: 1.012 },
    { tension: 260, friction: 22 }
  )
  const badgeSpring = useHoverSpring(
    hovered,
    { rotate: 0, scale: 1 },
    { rotate: 45, scale: 1.08 },
    { tension: 280, friction: 18 }
  )

  return (
    <RevealBlock as="li" delay={index * 90} y={48} duration={800}>
      <a
        href={item.href}
        onClick={(e) => {
          e.preventDefault()
          onOpenModal()
        }}
        onMouseEnter={() => canHover() && setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <article
          className="portfolio-card"
          style={{
            transform: `translateY(${cardSpring.y}px) scale(${cardSpring.scale})`,
          }}
        >
          <div className="portfolio-card__meta">
            <span>
              {item.category} — {item.year}
            </span>
            <span
              className="portfolio-card__badge"
              style={{
                transform: `rotate(${badgeSpring.rotate}deg) scale(${badgeSpring.scale})`,
              }}
              aria-hidden="true"
            >
              <ArrowUpRightIcon />
            </span>
          </div>

          <div className="portfolio-card__watermark" aria-hidden="true">
            <LogoMark className="portfolio-card__mark" />
            <span className="portfolio-card__reg">®</span>
          </div>

          <div className="portfolio-card__bottom">
            <h3 className="portfolio-card__title">{item.title}</h3>
            <p className="portfolio-card__desc">{item.description}</p>
            <div className="portfolio-card__tags">
              {item.tags.map((tag) => (
                <TagChip key={tag}>{tag}</TagChip>
              ))}
            </div>
          </div>
        </article>
      </a>
    </RevealBlock>
  )
}

export function Portfolio({ data, onOpenModal }) {
  return (
    <section id="works" className="portfolio-section">
      <div className="shell portfolio__inner">
        <div className="portfolio__header">
          <RevealBlock y={12}>
            <Eyebrow tone="dark" pill>
              {data.eyebrow}
            </Eyebrow>
          </RevealBlock>
          <LineReveal
            as="h2"
            lines={[data.heading]}
            delay={120}
            className="portfolio__heading"
          />
        </div>

        <ul className="portfolio__grid">
          {data.items.map((item, idx) => (
            <PortfolioCard
              key={item.title}
              item={item}
              index={idx}
              onOpenModal={onOpenModal}
            />
          ))}
        </ul>
      </div>
    </section>
  )
}

function ServiceRow({ item, index, onOpenModal }) {
  const [hovered, setHovered] = useState(false)
  const rowSpring = useHoverSpring(
    hovered,
    { bgAlpha: 0, padL: 1.5, padR: 1.5 },
    { bgAlpha: 1, padL: 2, padR: 1.25 },
    { tension: 240, friction: 26 }
  )
  const arrowSpring = useHoverSpring(
    hovered,
    { x: 0 },
    { x: 5 },
    { tension: 300, friction: 18 }
  )

  return (
    <RevealBlock
      as="li"
      delay={index * 80}
      y={24}
      className="services__row-wrap"
    >
      <a
        href={item.href}
        onClick={(e) => {
          e.preventDefault()
          onOpenModal()
        }}
        onMouseEnter={() => canHover() && setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <div
          className="service-row"
          style={{
            backgroundColor: `rgba(241, 240, 238, ${rowSpring.bgAlpha})`,
            paddingLeft: `${rowSpring.padL}rem`,
            paddingRight: `${rowSpring.padR}rem`,
          }}
        >
          <span className="service-row__index">{item.index}</span>
          <h3 className="service-row__title">{item.title}</h3>
          <p className="service-row__desc">{item.description}</p>
          <span
            className="service-row__badge"
            style={{ transform: `translateX(${arrowSpring.x}px)` }}
            aria-hidden="true"
          >
            <ArrowUpRightIcon />
          </span>
        </div>
      </a>
    </RevealBlock>
  )
}

export function Services({ data, onOpenModal }) {
  return (
    <section id="services" className="services-section">
      <div className="shell services__inner">
        <RevealBlock y={12}>
          <Eyebrow tone="dark">{data.eyebrow}</Eyebrow>
        </RevealBlock>

        <LineReveal
          as="h2"
          lines={[data.heading]}
          delay={120}
          className="services__heading"
        />

        <ul>
          {data.items.map((item, idx) => (
            <ServiceRow
              key={item.index}
              item={item}
              index={idx}
              onOpenModal={onOpenModal}
            />
          ))}
        </ul>
      </div>
    </section>
  )
}

function StatCounter({ value, suffix, label, index }) {
  const ref = useRef(null)
  const [display, setDisplay] = useState(() =>
    prefersReducedMotion() ? value : 0
  )
  const inView = useInViewOnce(ref)

  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return

    let lastTick = 0

    function updateFromScroll() {
      const now = performance.now()
      if (now - lastTick < 30) return
      lastTick = now

      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight || 1
      // start: "top bottom" -> rect.top = vh -> progress 0
      // end: "center center" -> rect.top + rect.height/2 = vh/2 -> progress 1
      const startY = vh
      const endY = vh / 2 - rect.height / 2
      const denom = startY - endY || 1
      const progress = Math.min(Math.max((startY - rect.top) / denom, 0), 1)
      setDisplay(Math.round(progress * value))
    }

    const initRaf = requestAnimationFrame(updateFromScroll)
    window.addEventListener('scroll', updateFromScroll, { passive: true })
    window.addEventListener('resize', updateFromScroll, { passive: true })
    return () => {
      cancelAnimationFrame(initRaf)
      window.removeEventListener('scroll', updateFromScroll)
      window.removeEventListener('resize', updateFromScroll)
    }
  }, [value])

  return (
    <li
      ref={ref}
      style={{
        opacity: inView || prefersReducedMotion() ? 1 : 0,
        transform:
          inView || prefersReducedMotion()
            ? 'translateY(0px)'
            : 'translateY(20px)',
        transition: prefersReducedMotion()
          ? 'none'
          : `opacity 720ms cubic-bezier(0.22, 1, 0.36, 1) ${index * 90}ms, transform 720ms cubic-bezier(0.22, 1, 0.36, 1) ${index * 90}ms`,
      }}
    >
      <div className="stat-item__value">
        {display}
        {suffix}
      </div>
      <div className="stat-item__label">{label}</div>
    </li>
  )
}

export function Stats({ data }) {
  return (
    <section id="stats" className="stats-section">
      <div className="shell stats__inner">
        <RevealBlock y={40} scale={0.99} duration={820} className="stats__panel">
          <Eyebrow tone="light">{data.eyebrow}</Eyebrow>

          <LineReveal
            as="h2"
            lines={[data.heading]}
            delay={120}
            className="stats__heading"
          />

          <ul className="stats__grid">
            {data.items.map((stat, idx) => (
              <StatCounter
                key={stat.label}
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
                index={idx}
              />
            ))}
          </ul>
        </RevealBlock>
      </div>
    </section>
  )
}

export function Footer({ brandName, copyright, watermark, data, onNavigate, onOpenModal }) {
  return (
    <footer className="site-footer">
      <div className="shell site-footer__inner">
        <div className="footer-cta">
          <LineReveal
            as="h2"
            lines={data.ctaLines}
            lineStagger={100}
            className="footer-cta__heading"
          />
          <PillButton
            variant="light"
            withArrow
            arrow="up-right"
            onClick={onOpenModal}
          >
            {data.ctaButton}
          </PillButton>
        </div>

        <div className="footer-columns">
          <div className="footer-brand">
            <div className="footer-brand__title">
              <LogoMark className="footer-brand__mark" />
              <span>{brandName}</span>
            </div>
            <p className="footer-brand__tagline">{data.tagline}</p>
          </div>

          {data.columns.map((col) => (
            <div key={col.title}>
              <h3 className="footer-col__title">{col.title}</h3>
              <ul className="footer-col__list">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <AnimatedLink
                      href={link.href}
                      onClick={(e) => {
                        if (link.isModal) {
                          e.preventDefault()
                          onOpenModal()
                        } else if (link.href.startsWith('#')) {
                          e.preventDefault()
                          onNavigate(link.href.slice(1))
                        }
                      }}
                    >
                      {link.label}
                    </AnimatedLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-legal">
          <span>{copyright}</span>
          <div className="footer-legal__links">
            {data.legal.map((item) => (
              <AnimatedLink
                key={item.label}
                href={item.href}
                maxShift={3}
                baseOpacity={0.7}
                onClick={(e) => e.preventDefault()}
              >
                {item.label}
              </AnimatedLink>
            ))}
          </div>
        </div>
      </div>

      <div className="site-footer__watermark" aria-hidden="true">
        {watermark}
      </div>
    </footer>
  )
}
