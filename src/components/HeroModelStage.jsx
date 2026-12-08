import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { prefersReducedMotion } from '../utils/motion'

const FACE_LEFT_Y = -0.42 // Turn models slightly left (~24 deg) toward hero copy
const BRUSH_RADIUS = 143
const DECAY = 0.016
const FADE_FRAMES = 120

function normalizeModel(scene, targetHeight = 2.55) {
  const wrapper = new THREE.Group()
  wrapper.add(scene)

  const box = new THREE.Box3().setFromObject(scene)
  const size = new THREE.Vector3()
  const center = new THREE.Vector3()
  box.getSize(size)
  box.getCenter(center)

  const maxDim = Math.max(size.x, size.y, size.z) || 1
  const scale = targetHeight / maxDim

  scene.scale.setScalar(scale)
  scene.position.set(-center.x * scale, -center.y * scale, -center.z * scale)

  scene.traverse((child) => {
    if (child.isMesh) {
      child.castShadow = true
      child.receiveShadow = true
      if (child.material) {
        child.material.needsUpdate = true
      }
    }
  })

  return wrapper
}

/**
 * 3D Hero Stage with Liquid Cursor Reveal:
 * - Default base layer: 3D Hatsune Miku model facing slightly left
 * - Cursor trail layer: soft decaying liquid mask revealing 3D Kasane Teto
 */
export function HeroModelStage({ defaultModel, hoverModel }) {
  const containerRef = useRef(null)
  const displayCanvasRef = useRef(null)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const container = containerRef.current
    const displayCanvas = displayCanvasRef.current
    if (!container || !displayCanvas) return

    const displayCtx = displayCanvas.getContext('2d')
    if (!displayCtx) return

    let disposed = false
    const reduced = prefersReducedMotion()

    // Single offscreen WebGL renderer shared by both models
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: true,
    })
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.12
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100)
    camera.position.set(0, 0.2, 6.2)

    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xc7c5c0, 1.35)
    hemiLight.position.set(0, 5, 0)
    scene.add(hemiLight)

    const keyLight = new THREE.DirectionalLight(0xfffaf3, 1.8)
    keyLight.position.set(3.5, 5, 4.5)
    keyLight.castShadow = true
    keyLight.shadow.mapSize.set(1024, 1024)
    keyLight.shadow.radius = 4
    scene.add(keyLight)

    const fillLight = new THREE.DirectionalLight(0xeef2ff, 0.75)
    fillLight.position.set(-4, 2, 3)
    scene.add(fillLight)

    const rimLight = new THREE.DirectionalLight(0xcf8047, 0.65)
    rimLight.position.set(1, 3, -4)
    scene.add(rimLight)

    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(8, 8),
      new THREE.ShadowMaterial({ opacity: 0.14 })
    )
    shadowPlane.rotation.x = -Math.PI / 2
    shadowPlane.position.y = -1.32
    shadowPlane.receiveShadow = true
    scene.add(shadowPlane)

    const stagePivot = new THREE.Group()
    stagePivot.rotation.y = FACE_LEFT_Y
    scene.add(stagePivot)

    const mikuHolder = new THREE.Group()
    const tetoHolder = new THREE.Group()
    tetoHolder.visible = false
    stagePivot.add(mikuHolder)
    stagePivot.add(tetoHolder)

    let mikuReady = false
    let tetoReady = false

    const loader = new GLTFLoader()
    loader.load(defaultModel, (gltf) => {
      if (disposed) return
      mikuHolder.add(normalizeModel(gltf.scene, 2.55))
      mikuReady = true
      if (tetoReady || !hoverModel) setLoaded(true)
    })

    loader.load(hoverModel, (gltf) => {
      if (disposed) return
      tetoHolder.add(normalizeModel(gltf.scene, 2.55))
      tetoReady = true
      if (mikuReady) setLoaded(true)
    })

    // Offscreen 2D canvases for liquid brush mask & Teto composite
    const maskCanvas = document.createElement('canvas')
    const maskCtx = maskCanvas.getContext('2d')
    const tetoCompCanvas = document.createElement('canvas')
    const tetoCompCtx = tetoCompCanvas.getContext('2d')
    const brushCanvas = document.createElement('canvas')
    const brushCtx = brushCanvas.getContext('2d')

    let width = 1
    let height = 1
    let dpr = 1
    let radius = BRUSH_RADIUS
    let diameter = Math.ceil(radius * 2)

    const points = []
    let lastPoint = null
    let idle = FADE_FRAMES + 1
    let pointerNormX = 0
    let pointerNormY = 0

    function rebuildBrush() {
      diameter = Math.ceil(radius * 2)
      brushCanvas.width = diameter
      brushCanvas.height = diameter
      if (!brushCtx) return

      const half = diameter / 2
      brushCtx.clearRect(0, 0, diameter, diameter)
      const grad = brushCtx.createRadialGradient(half, half, 0, half, half, radius)
      grad.addColorStop(0, 'rgba(255, 255, 255, 1)')
      grad.addColorStop(0.55, 'rgba(255, 255, 255, 0.82)')
      grad.addColorStop(1, 'rgba(255, 255, 255, 0)')
      brushCtx.fillStyle = grad
      brushCtx.fillRect(0, 0, diameter, diameter)
    }

    function measure() {
      const rect = container.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      const cssW = Math.max(1, rect.width)
      const cssH = Math.max(1, rect.height)
      width = Math.max(1, Math.round(cssW * dpr))
      height = Math.max(1, Math.round(cssH * dpr))

      displayCanvas.width = width
      displayCanvas.height = height
      maskCanvas.width = width
      maskCanvas.height = height
      tetoCompCanvas.width = width
      tetoCompCanvas.height = height

      renderer.setPixelRatio(dpr)
      renderer.setSize(cssW, cssH, false)
      camera.aspect = cssW / cssH
      camera.updateProjectionMatrix()

      const isDesktop = window.innerWidth >= 1024
      stagePivot.position.x = isDesktop ? 0.35 : 0
      stagePivot.position.y = isDesktop ? -0.02 : 0.2
      shadowPlane.position.x = stagePivot.position.x
      shadowPlane.position.y = stagePivot.position.y - 1.28

      radius = BRUSH_RADIUS * dpr
      rebuildBrush()
    }

    function stampMask(x, y) {
      if (!maskCtx) return
      const half = diameter / 2
      maskCtx.globalCompositeOperation = 'source-over'
      maskCtx.drawImage(brushCanvas, x - half, y - half)
    }

    function handlePointerMove(e) {
      if (reduced) return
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

      pointerNormX = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1
      pointerNormY = -((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1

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

    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(container)
    window.addEventListener('pointermove', handlePointerMove, { passive: true })

    let rafId = 0

    function animate(now) {
      if (disposed) return

      const t = now * 0.001
      const bob = reduced ? 0 : Math.sin(t * 1.8) * 0.055
      const targetRotY = FACE_LEFT_Y + (reduced ? 0 : pointerNormX * 0.14)
      const targetRotX = reduced ? 0 : -pointerNormY * 0.07

      stagePivot.rotation.y += (targetRotY - stagePivot.rotation.y) * 0.08
      stagePivot.rotation.x += (targetRotX - stagePivot.rotation.x) * 0.08
      mikuHolder.position.y = bob
      tetoHolder.position.y = bob

      const drawing = points.length > 0 && !reduced
      if (drawing) {
        idle = 0
      } else if (idle <= FADE_FRAMES) {
        idle += 1
      }

      const maskActive = !reduced && tetoReady && maskCtx && tetoCompCtx && idle <= FADE_FRAMES

      if (maskActive) {
        const fade = drawing ? DECAY : Math.min(DECAY + idle * 0.004, 0.5)
        maskCtx.globalCompositeOperation = 'destination-out'
        maskCtx.fillStyle = `rgba(0, 0, 0, ${fade})`
        maskCtx.fillRect(0, 0, width, height)

        if (drawing) {
          for (let i = 0; i < points.length; i++) {
            stampMask(points[i].x, points[i].y)
          }
          points.length = 0
        }

        if (idle === FADE_FRAMES) {
          maskCtx.clearRect(0, 0, width, height)
        }
      } else {
        points.length = 0
      }

      // 1. Render base Miku model
      mikuHolder.visible = true
      tetoHolder.visible = false
      renderer.render(scene, camera)

      displayCtx.clearRect(0, 0, width, height)
      displayCtx.globalCompositeOperation = 'source-over'
      displayCtx.drawImage(renderer.domElement, 0, 0)

      // 2. If liquid trail is active, carve mask out of Miku and composite live Teto inside
      if (maskActive && idle < FADE_FRAMES) {
        displayCtx.globalCompositeOperation = 'destination-out'
        displayCtx.drawImage(maskCanvas, 0, 0)

        mikuHolder.visible = false
        tetoHolder.visible = true
        renderer.render(scene, camera)

        tetoCompCtx.clearRect(0, 0, width, height)
        tetoCompCtx.globalCompositeOperation = 'source-over'
        tetoCompCtx.drawImage(maskCanvas, 0, 0)
        tetoCompCtx.globalCompositeOperation = 'source-in'
        tetoCompCtx.drawImage(renderer.domElement, 0, 0)

        displayCtx.globalCompositeOperation = 'source-over'
        displayCtx.drawImage(tetoCompCanvas, 0, 0)
      }

      rafId = requestAnimationFrame(animate)
    }

    rafId = requestAnimationFrame(animate)

    return () => {
      disposed = true
      cancelAnimationFrame(rafId)
      ro.disconnect()
      window.removeEventListener('pointermove', handlePointerMove)
      renderer.dispose()
    }
  }, [defaultModel, hoverModel])

  return (
    <div
      ref={containerRef}
      className={`hero-model-stage ${loaded ? 'is-loaded' : ''}`}
    >
      <canvas
        ref={displayCanvasRef}
        aria-hidden="true"
        className="hero-model-stage__canvas"
      />
    </div>
  )
}
