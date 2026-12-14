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

// 2D maple-leaf silhouette vertices normalized around (0, 0)
const MAPLE_OUTLINE: [number, number][] = [
  [0, -1.0],
  [0.16, -0.58],
  [0.52, -0.78],
  [0.36, -0.34],
  [0.78, -0.42],
  [0.62, -0.06],
  [0.98, 0.08],
  [0.54, 0.28],
  [0.64, 0.62],
  [0.24, 0.48],
  [0.12, 0.88],
  [0, 0.68],
  [-0.12, 0.88],
  [-0.24, 0.48],
  [-0.64, 0.62],
  [-0.54, 0.28],
  [-0.98, 0.08],
  [-0.62, -0.06],
  [-0.78, -0.42],
  [-0.36, -0.34],
  [-0.52, -0.78],
  [-0.16, -0.58],
]

function project3D(
  p: Vec3,
  rotY: number,
  rotX: number,
  camZ: number,
  cx: number,
  cy: number,
  scale: number,
) {
  // Rotate around Y
  const cosY = Math.cos(rotY)
  const sinY = Math.sin(rotY)
  const x1 = p.x * cosY - p.z * sinY
  const z1 = p.x * sinY + p.z * cosY

  // Rotate around X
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

    // Generate deterministic 3D floating shards around the central monolith
    const shards: Shard[] = Array.from({ length: 28 }, (_, i) => {
      const angle = (i / 28) * Math.PI * 2 + (i % 3) * 0.4
      const radius = 1.45 + (i % 5) * 0.38
      return {
        pos: {
          x: Math.cos(angle) * radius,
          y: ((i % 7) - 3) * 0.42,
          z: Math.sin(angle) * radius,
        },
        rot: i * 0.7,
        speed: 0.25 + (i % 4) * 0.12,
        size: 0.06 + (i % 3) * 0.035,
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
    let startTime = performance.now()

    const renderFrame = (now: number) => {
      const t = reducedMotion ? 0 : (now - startTime) * 0.001
      const w = window.innerWidth
      const h = window.innerHeight
      const s = stateRef.current

      // Smoothly damp mouse parallax
      s.mouseX += (s.targetMouseX - s.mouseX) * 0.06
      s.mouseY += (s.targetMouseY - s.mouseY) * 0.06

      ctx.clearRect(0, 0, w, h)

      // Atmospheric radial glow shifting with activeScene
      const sceneColors = [
        'rgba(16, 223, 230, 0.16)', // 01 Beginning
        'rgba(0, 96, 113, 0.22)',   // 02 People
        'rgba(247, 140, 40, 0.18)', // 03 Struggle
        'rgba(16, 223, 230, 0.18)', // 04 Memories
        'rgba(217, 104, 30, 0.20)', // 05 Legacy
      ]
      const glowColor = sceneColors[s.scene] ?? sceneColors[0]
      const cx = w * (w >= 1024 ? 0.62 : 0.5) - s.mouseX * 26
      const cy = h * 0.48 - s.mouseY * 18

      const rad = ctx.createRadialGradient(cx, cy, 10, cx, cy, Math.max(w, h) * 0.55)
      rad.addColorStop(0, glowColor)
      rad.addColorStop(0.55, 'rgba(0, 70, 82, 0.08)')
      rad.addColorStop(1, 'rgba(4, 42, 51, 0)')
      ctx.fillStyle = rad
      ctx.fillRect(0, 0, w, h)

      // Camera dolly driven by scroll + subtle idle orbit
      const camZ = 4.2 - s.scroll * 1.15
      const rotY = t * 0.22 + s.scroll * Math.PI * 1.35 + s.mouseX * 0.35
      const rotX = -0.18 + Math.sin(t * 0.3) * 0.06 + s.mouseY * 0.22
      const scale = Math.min(w, h) * 0.27

      // Project front and back faces of extruded maple-leaf monolith
      const thickness = 0.22
      const frontPts = MAPLE_OUTLINE.map(([x, y]) =>
        project3D({ x, y, z: thickness }, rotY, rotX, camZ, cx, cy, scale),
      )
      const backPts = MAPLE_OUTLINE.map(([x, y]) =>
        project3D({ x, y, z: -thickness }, rotY, rotX, camZ, cx, cy, scale),
      )

      // Draw sculptural side facets (extrusion)
      for (let i = 0; i < MAPLE_OUTLINE.length; i++) {
        const next = (i + 1) % MAPLE_OUTLINE.length
        ctx.beginPath()
        ctx.moveTo(frontPts[i].x, frontPts[i].y)
        ctx.lineTo(frontPts[next].x, frontPts[next].y)
        ctx.lineTo(backPts[next].x, backPts[next].y)
        ctx.lineTo(backPts[i].x, backPts[i].y)
        ctx.closePath()
        ctx.fillStyle = i % 2 === 0 ? 'rgba(0, 96, 113, 0.28)' : 'rgba(16, 223, 230, 0.14)'
        ctx.fill()
        ctx.strokeStyle = 'rgba(16, 223, 230, 0.24)'
        ctx.lineWidth = 0.8
        ctx.stroke()
      }

      // Draw back & front crystal faces
      const drawFace = (pts: typeof frontPts, fill: string, stroke: string) => {
        ctx.beginPath()
        pts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)))
        ctx.closePath()
        ctx.fillStyle = fill
        ctx.fill()
        ctx.strokeStyle = stroke
        ctx.lineWidth = 1.25
        ctx.stroke()
      }

      drawFace(backPts, 'rgba(4, 42, 51, 0.45)', 'rgba(247, 140, 40, 0.35)')
      drawFace(frontPts, 'rgba(0, 96, 113, 0.32)', 'rgba(16, 223, 230, 0.72)')

      // Internal architectural rib lines from center to maple tips
      const centerProj = project3D({ x: 0, y: 0.08, z: thickness + 0.04 }, rotY, rotX, camZ, cx, cy, scale)
      ctx.strokeStyle = 'rgba(247, 140, 40, 0.28)'
      ctx.lineWidth = 0.75
      for (let i = 0; i < frontPts.length; i += 2) {
        ctx.beginPath()
        ctx.moveTo(centerProj.x, centerProj.y)
        ctx.lineTo(frontPts[i].x, frontPts[i].y)
        ctx.stroke()
      }

      // Draw floating 3D memory shards
      const projectedShards = shards
        .map(sh => {
          const orbitPos = {
            x: sh.pos.x,
            y: sh.pos.y + Math.sin(t * sh.speed + sh.rot) * 0.12,
            z: sh.pos.z,
          }
          const proj = project3D(orbitPos, rotY * 0.7, rotX * 0.6, camZ, cx, cy, scale)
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
