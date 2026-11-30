import { useEffect, useRef, useState } from 'react'

/**
 * CustomCursor — editorial maple-leaf-inspired dual-ring cursor.
 * Desktop-only (pointer: fine). Respects prefers-reduced-motion.
 */
export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const [isHovering, setIsHovering] = useState(false)
  const [isClicking, setIsClicking] = useState(false)
  const posRef = useRef({ x: -100, y: -100 })
  const rafRef = useRef<number>(0)

  useEffect(() => {
    // Only activate on fine-pointer (mouse) devices
    if (!window.matchMedia('(pointer: fine)').matches) return
    // Respect prefers-reduced-motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const el = cursorRef.current
    if (!el) return

    const onMove = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY }
    }

    const loop = () => {
      if (el) {
        el.style.transform = `translate(calc(${posRef.current.x}px - 50%), calc(${posRef.current.y}px - 50%))`
      }
      rafRef.current = requestAnimationFrame(loop)
    }

    const onEnter = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (target.closest('a, button, [role="button"], input, textarea, select, label')) {
        setIsHovering(true)
      }
    }
    const onLeave = () => setIsHovering(false)
    const onDown = () => setIsClicking(true)
    const onUp = () => setIsClicking(false)

    document.addEventListener('mousemove', onMove)
    document.addEventListener('mouseover', onEnter)
    document.addEventListener('mouseout', onLeave)
    document.addEventListener('mousedown', onDown)
    document.addEventListener('mouseup', onUp)

    rafRef.current = requestAnimationFrame(loop)

    return () => {
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onEnter)
      document.removeEventListener('mouseout', onLeave)
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('mouseup', onUp)
      cancelAnimationFrame(rafRef.current)
    }
  }, [])

  // Don't render on touch devices
  if (typeof window !== 'undefined' && !window.matchMedia('(pointer: fine)').matches) {
    return null
  }

  return (
    <div
      ref={cursorRef}
      className={`kifaah-cursor${isHovering ? ' is-hovering' : ''}${isClicking ? ' is-clicking' : ''}`}
      aria-hidden="true"
    >
      <div className="kifaah-cursor__ring">
        <div className="kifaah-cursor__dot" />
      </div>
    </div>
  )
}
