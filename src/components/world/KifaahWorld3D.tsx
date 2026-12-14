import { useEffect, useRef } from 'react'

interface Props {
  /** Normalized scroll progress across the 5 scenes (0 to 1) */
  scrollProgress: number
  /** Active scene index (0 to 4) */
  activeScene: number
}

interface Vec3 {
  x: number
  y: number
  z: number
}

interface Shard {
  pos: Vec3
  rot: number
  speed: number
  size: number
  hue: 'cyan' | 'orange' | 'teal'
}

function project3D(
  p: Vec3,
  rotY: number,
  rotX: number,
  camZ: number,
  cx: number,
  cy: number,
  scale: number,
) {
  const cosY = Math.cos(rotY)
  const sinY = Math.sin(rotY)
  const x1 = p.x * cosY - p.z * sinY
  const z1 = p.x * sinY + p.z * cosY

  const cosX = Math.cos(rotX)
  const sinX = Math.sin(rotX)
  const y2 = p.y * cosX - z1 * sinX
  const z2 = p.y * sinX + z1 * cosX

  const depth = camZ + z2
  const fov = 3.2
  const factor = fov / Math.max(0.6, depth)

  return {
    x: cx + x1 * scale * factor,
    y: cy + y2 * scale * factor,
    z: depth,
    factor,
  }
}

function createTintedLogo(img: HTMLImageElement, color: string): HTMLCanvasElement {
  const off = document.createElement('canvas')
  off.width = img.naturalWidth || 400
  off.height = img.naturalHeight || 540
  const octx = off.getContext('2d')
  if (octx) {
    octx.drawImage(img, 0, 0, off.width, off.height)
    octx.globalCompositeOperation = 'source-in'
    octx.fillStyle = color
    octx.fillRect(0, 0, off.width, off.height)
  }
  return off
}

export default function KifaahWorld3D({ scrollProgress, activeScene }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const stateRef = useRef({
    scroll: scrollProgress,
    scene: activeScene,
    mouseX: 0,
    mouseY: 0,
    targetMouseX: 0,
    targetMouseY: 0,
  })

  useEffect(() => {
    stateRef.current.scroll = scrollProgress
    stateRef.current.scene = activeScene
  }, [scrollProgress, activeScene])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // Load the actual KIIFAH emblem for 3D extrusion
    const logoImg = new Image()
    logoImg.src = '/branding/kifah-fix-bwangett.png'
    let tealSlice: HTMLCanvasElement | null = null
    let cyanSlice: HTMLCanvasElement | null = null
    let orangeSlice: HTMLCanvasElement | null = null
    let logoLoaded = false

    logoImg.onload = () => {
      tealSlice = createTintedLogo(logoImg, '#006071')
      cyanSlice = createTintedLogo(logoImg, '#10DFE6')
      orangeSlice = createTintedLogo(logoImg, '#F78C28')
      logoLoaded = true
      if (reducedMotion) {
        rafId = requestAnimationFrame(renderFrame)
      }
    }

    // Floating 3D memory shards orbiting the central logo monolith
    const shards: Shard[] = Array.from({ length: 28 }, (_, i) => {
      const angle = (i / 28) * Math.PI * 2 + (i % 3) * 0.4
      const radius = 1.45 + (i % 5) * 0.36
      return {
        pos: {
          x: Math.cos(angle) * radius,
          y: ((i % 7) - 3) * 0.42,
          z: Math.sin(angle) * radius,
        },
        rot: i * 0.7,
        speed: 0.25 + (i % 4) * 0.12,
        size: 0.055 + (i % 3) * 0.032,
        hue: i % 5 === 0 ? 'orange' : i % 2 === 0 ? 'cyan' : 'teal',
      }
    })

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75)
      canvas.width = Math.floor(window.innerWidth * dpr)
      canvas.height = Math.floor(window.innerHeight * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const onMouseMove = (e: MouseEvent) => {
      stateRef.current.targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2
      stateRef.current.targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('mousemove', onMouseMove, { passive: true })

    let rafId = 0
    const startTime = performance.now()

    const renderFrame = (now: number) => {
      const t = reducedMotion ? 0 : (now - startTime) * 0.001
      const w = window.innerWidth
      const h = window.innerHeight
      const s = stateRef.current

      s.mouseX += (s.targetMouseX - s.mouseX) * 0.06
      s.mouseY += (s.targetMouseY - s.mouseY) * 0.06

      ctx.clearRect(0, 0, w, h)

      // Atmospheric radial glow shifting per scene
      const sceneColors = [
        'rgba(16, 223, 230, 0.18)', // 01 Beginning
        'rgba(0, 96, 113, 0.24)',   // 02 People
        'rgba(247, 140, 40, 0.20)', // 03 Struggle
        'rgba(16, 223, 230, 0.18)', // 04 Memories
        'rgba(217, 104, 30, 0.22)', // 05 Legacy
      ]
      const glowColor = sceneColors[s.scene] ?? sceneColors[0]
      const cx = w * (w >= 1024 ? 0.65 : 0.5) - s.mouseX * 26
      const cy = h * 0.48 - s.mouseY * 18

      const rad = ctx.createRadialGradient(cx, cy, 10, cx, cy, Math.max(w, h) * 0.55)
      rad.addColorStop(0, glowColor)
      rad.addColorStop(0.55, 'rgba(0, 70, 82, 0.08)')
      rad.addColorStop(1, 'rgba(4, 42, 51, 0)')
      ctx.fillStyle = rad
      ctx.fillRect(0, 0, w, h)

      // Camera dolly driven by scroll + smooth idle oscillation
      const camZ = 4.2 - s.scroll * 1.15
      const rotY = Math.sin(t * 0.45) * 0.32 + s.scroll * Math.PI * 0.65 + s.mouseX * 0.35
      const rotX = -0.08 + Math.sin(t * 0.3) * 0.05 + s.mouseY * 0.2
      const scale = Math.min(w, h) * 0.28

      // Subtle 3D orbital rings behind/around the logo
      const ringPts: { x: number; y: number }[] = []
      const ringSteps = 48
      for (let i = 0; i <= ringSteps; i++) {
        const a = (i / ringSteps) * Math.PI * 2
        const p = project3D(
          { x: Math.cos(a) * 1.32, y: Math.sin(a) * 0.36, z: Math.sin(a) * 1.32 },
          rotY * 0.5 + t * 0.12,
          rotX + 0.35,
          camZ,
          cx,
          cy,
          scale,
        )
        ringPts.push({ x: p.x, y: p.y })
      }
      ctx.beginPath()
      ringPts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)))
      ctx.strokeStyle = 'rgba(16, 223, 230, 0.22)'
      ctx.lineWidth = 1
      ctx.stroke()

      // Render 3D Extruded KIIFAH Logo
      if (logoLoaded && tealSlice && cyanSlice && orangeSlice) {
        const aspect = (logoImg.naturalWidth || 400) / (logoImg.naturalHeight || 540)
        const baseH = scale * 2.15
        const baseW = baseH * aspect
        const foreshortenX = Math.max(0.22, Math.abs(Math.cos(rotY)))
        const layers = 14
        const depthSpan = 0.28

        for (let i = 0; i < layers; i++) {
          const norm = i / (layers - 1) // 0 = back, 1 = front
          const z = (norm - 0.5) * depthSpan
          const proj = project3D({ x: 0, y: 0, z }, rotY, rotX, camZ, cx, cy, scale)
          const drawW = baseW * proj.factor * foreshortenX * 0.72
          const drawH = baseH * proj.factor * 0.72

          ctx.save()
          ctx.translate(proj.x, proj.y)
          ctx.transform(1, Math.sin(rotX) * 0.14 * Math.sin(rotY), Math.sin(rotY) * 0.08, 1, 0, 0)

          if (i === 0) {
            // Back orange rim highlight
            ctx.globalAlpha = 0.48
            ctx.drawImage(orangeSlice, -drawW / 2, -drawH / 2, drawW, drawH)
          } else if (i < layers - 1) {
            // Extruded body slices alternating deep teal & subtle cyan
            ctx.globalAlpha = 0.22 + norm * 0.28
            ctx.drawImage(i % 3 === 0 ? cyanSlice : tealSlice, -drawW / 2, -drawH / 2, drawW, drawH)
          } else {
            // Front crisp illuminated KIIFAH logo
            ctx.globalAlpha = 0.96
            ctx.shadowColor = s.scene === 2 ? 'rgba(247, 140, 40, 0.45)' : 'rgba(16, 223, 230, 0.45)'
            ctx.shadowBlur = 24
            ctx.drawImage(logoImg, -drawW / 2, -drawH / 2, drawW, drawH)
          }
          ctx.restore()
        }
      }

      // Draw floating 3D memory shards
      const projectedShards = shards
        .map(sh => {
          const orbitPos = {
            x: sh.pos.x,
            y: sh.pos.y + Math.sin(t * sh.speed + sh.rot) * 0.12,
            z: sh.pos.z,
          }
          const proj = project3D(orbitPos, rotY * 0.7 + t * 0.15, rotX * 0.6, camZ, cx, cy, scale)
          return { sh, proj }
        })
        .sort((a, b) => b.proj.z - a.proj.z)

      for (const { sh, proj } of projectedShards) {
        if (proj.z <= 0.4) continue
        const r = sh.size * scale * proj.factor
        ctx.save()
        ctx.translate(proj.x, proj.y)
        ctx.rotate(t * sh.speed + sh.rot)
        ctx.beginPath()
        ctx.moveTo(0, -r)
        ctx.lineTo(r * 0.75, 0)
        ctx.lineTo(0, r)
        ctx.lineTo(-r * 0.75, 0)
        ctx.closePath()
        ctx.fillStyle =
          sh.hue === 'orange'
            ? 'rgba(247, 140, 40, 0.48)'
            : sh.hue === 'cyan'
              ? 'rgba(16, 223, 230, 0.36)'
              : 'rgba(0, 96, 113, 0.42)'
        ctx.fill()
        ctx.strokeStyle = sh.hue === 'orange' ? 'rgba(247, 140, 40, 0.85)' : 'rgba(16, 223, 230, 0.6)'
        ctx.lineWidth = 0.8
        ctx.stroke()
        ctx.restore()
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(renderFrame)
      }
    }

    rafId = requestAnimationFrame(renderFrame)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMouseMove)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
    />
  )
}
