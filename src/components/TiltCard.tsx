import { useRef, useState } from 'react'
import type { ReactNode, MouseEvent } from 'react'

type TiltCardProps = {
  children: ReactNode
  className?: string
  glowColor?: string
  onClick?: () => void
}

export function TiltCard({
  children,
  className = '',
  glowColor = 'rgba(0, 212, 255, 0.16)',
  onClick,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [style, setStyle] = useState({
    transform: 'perspective(900px) rotateX(0deg) rotateY(0deg)',
    spotX: '50%',
    spotY: '50%',
    active: false,
  })

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const px = x / rect.width
    const py = y / rect.height
    const rx = (0.5 - py) * 9
    const ry = (px - 0.5) * 9

    setStyle({
      transform: `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`,
      spotX: `${(px * 100).toFixed(1)}%`,
      spotY: `${(py * 100).toFixed(1)}%`,
      active: true,
    })
  }

  const handleLeave = () => {
    setStyle({
      transform: 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)',
      spotX: '50%',
      spotY: '50%',
      active: false,
    })
  }

  return (
    <div
      ref={ref}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        transform: style.transform,
        transition: style.active
          ? 'transform 0.12s ease-out, border-color 0.3s ease, box-shadow 0.3s ease'
          : 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s ease, box-shadow 0.3s ease',
      }}
      className={`glass-card glass-card-hover relative overflow-hidden ${className}`}
    >
      {/* Dynamic radial hover spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: style.active ? 1 : 0,
          background: `radial-gradient(320px circle at ${style.spotX} ${style.spotY}, ${glowColor}, transparent 70%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  )
}
