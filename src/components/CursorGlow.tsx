import { useEffect, useState } from 'react'

export function CursorGlow() {
  const [pos, setPos] = useState({ x: -300, y: -300 })
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!finePointer || reduced) return

    const onMove = (e: PointerEvent) => {
      setPos({ x: e.clientX, y: e.clientY })
      setVisible(true)
    }
    const onLeave = () => setVisible(false)

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  if (!visible) return null

  return (
    <>
      {/* Wide ambient mouse-follow neon lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1] transition-opacity duration-300"
        style={{
          background: `radial-gradient(520px circle at ${pos.x}px ${pos.y}px, rgba(0, 212, 255, 0.08), rgba(168, 85, 247, 0.045) 40%, transparent 72%)`,
        }}
      />
      {/* Crisp subtle cursor ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[60] h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-400/50 bg-cyan-400/5 transition-transform duration-75 ease-out"
        style={{
          transform: `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`,
          boxShadow: '0 0 18px rgba(0, 212, 255, 0.25)',
        }}
      />
    </>
  )
}
