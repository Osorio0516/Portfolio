import { useCallback, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import { portfolioData } from './data/portfolio'
import { PageLoader } from './components/PageLoader'
import { NavMenu, RequestModal } from './components/Overlays'
import {
  About,
  CreateBand,
  Footer,
  Header,
  Hero,
  Portfolio,
  Services,
  Stats,
} from './components/Sections'
import { formatClock } from './utils/clock'

function applyAdaptiveGrid() {
  const FONT_BASE = 16
  const baseWidth = 1920
  const coef = 0.6666
  const w = window.innerWidth
  const widthReduction = ((baseWidth - w) / baseWidth) * 100
  const size = FONT_BASE - (FONT_BASE * (widthReduction * coef)) / 100
  if (size > FONT_BASE) {
    document.documentElement.style.fontSize = `${size}px`
  } else {
    document.documentElement.style.removeProperty('font-size')
  }
}

export function App() {
  const [ready, setReady] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [clock, setClock] = useState(() => formatClock(new Date()))

  const lenisRef = useRef(null)
  const scrollEnabledRef = useRef(true)

  // Adaptive grid scale-up above 1920px
  useEffect(() => {
    applyAdaptiveGrid()
    window.addEventListener('resize', applyAdaptiveGrid)
    return () => window.removeEventListener('resize', applyAdaptiveGrid)
  }, [])

  // Lenis smooth scroll + rAF loop
  useEffect(() => {
    window.scrollTo(0, 0)
    const lenis = new Lenis({ smoothWheel: true })
    lenisRef.current = lenis
    if (!scrollEnabledRef.current) {
      lenis.stop()
    }

    let rafId = 0
    function raf(t) {
      lenis.raf(t)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  // Live local clock every 1s
  useEffect(() => {
    const id = window.setInterval(() => {
      setClock(formatClock(new Date()))
    }, 1000)
    return () => window.clearInterval(id)
  }, [])

  const stopScroll = useCallback(() => {
    scrollEnabledRef.current = false
    lenisRef.current?.stop()
    const html = document.documentElement
    html.style.position = 'relative'
    html.style.overflow = 'hidden'
    html.style.height = '100%'
  }, [])

  const startScroll = useCallback(() => {
    scrollEnabledRef.current = true
    const html = document.documentElement
    html.style.removeProperty('position')
    html.style.removeProperty('overflow')
    html.style.removeProperty('height')
    lenisRef.current?.start()
  }, [])

  const scrollToSection = useCallback(
    (id) => {
      const target = document.getElementById(id)
      if (!target) return
      scrollEnabledRef.current = false
      lenisRef.current?.stop()
      window.setTimeout(() => {
        const top =
          target.getBoundingClientRect().top + (window.pageYOffset || 0)
        window.scrollTo({ top, behavior: 'smooth' })
        window.setTimeout(() => {
          scrollEnabledRef.current = true
          lenisRef.current?.start()
        }, 100)
      }, 50)
    },
    []
  )

  const handleReady = useCallback(() => {
    setReady(true)
  }, [])

  return (
    <>
      <PageLoader
        brandName={portfolioData.brand.name}
        tagline={portfolioData.brand.tagline}
        onReady={handleReady}
        stopScroll={stopScroll}
        startScroll={startScroll}
      />

      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <Header
        brandName={portfolioData.brand.name}
        navItems={portfolioData.nav}
        ready={ready}
        clock={clock}
        onNavigate={scrollToSection}
        onOpenMenu={() => setMenuOpen(true)}
        onOpenModal={() => setModalOpen(true)}
      />

      <main id="main">
        <Hero
          data={portfolioData.hero}
          ready={ready}
          onNavigate={scrollToSection}
          onOpenModal={() => setModalOpen(true)}
        />
        <About
          data={portfolioData.about}
          onNavigate={scrollToSection}
          onOpenModal={() => setModalOpen(true)}
        />
        <CreateBand items={portfolioData.createBand} />
        <Portfolio
          data={portfolioData.portfolio}
          onOpenModal={() => setModalOpen(true)}
        />
        <Services
          data={portfolioData.services}
          onOpenModal={() => setModalOpen(true)}
        />
        <Stats data={portfolioData.stats} />
      </main>

      <Footer
        brandName={portfolioData.brand.name}
        copyright={portfolioData.brand.copyright}
        watermark={portfolioData.hero.watermark}
        data={portfolioData.footer}
        onNavigate={scrollToSection}
        onOpenModal={() => setModalOpen(true)}
      />

      <NavMenu
        open={menuOpen}
        brandName={portfolioData.brand.name}
        navItems={portfolioData.nav}
        liveTime={clock.time}
        onClose={() => setMenuOpen(false)}
        onNavigate={scrollToSection}
        onOpenModal={() => setModalOpen(true)}
        stopScroll={stopScroll}
        startScroll={startScroll}
      />

      <RequestModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        stopScroll={stopScroll}
        startScroll={startScroll}
      />
    </>
  )
}

export default App
