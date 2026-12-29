import type { ProjectItem } from '../data/portfolioData'

const GRADIENT_MAP: Record<ProjectItem['accent'], string> = {
  blue: 'from-[#071525] via-[#0b1f3a] to-[#111122]',
  crimson: 'from-[#220714] via-[#340c22] to-[#11111f]',
  violet: 'from-[#160a2b] via-[#241046] to-[#0f1021]',
  multi: 'from-[#1b091e] via-[#131433] to-[#071d2c]',
}

const GLOW_MAP: Record<ProjectItem['accent'], string> = {
  blue: 'rgba(0, 212, 255, 0.35)',
  crimson: 'rgba(255, 46, 99, 0.35)',
  violet: 'rgba(168, 85, 247, 0.35)',
  multi: 'rgba(200, 107, 240, 0.35)',
}

export function ProjectVisual({
  motif,
  accent,
  title,
}: {
  motif: ProjectItem['motif']
  accent: ProjectItem['accent']
  title: string
}) {
  return (
    <div
      className={`relative flex h-48 w-full items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br ${GRADIENT_MAP[accent]}`}
    >
      {/* Subtle radial neon backlight */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at 72% 28%, ${GLOW_MAP[accent]}, transparent 58%)`,
        }}
      />
      {/* Perspective grid texture */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {motif === 'travel' && (
        <svg
          viewBox="0 0 240 120"
          className="relative z-10 h-28 w-56 drop-shadow-[0_0_24px_rgba(0,212,255,0.45)]"
          aria-label={title}
        >
          <path
            d="M24 88 C68 24, 152 24, 212 52"
            fill="none"
            stroke="#00d4ff"
            strokeWidth="2.5"
            strokeDasharray="6 6"
          />
          <circle cx="24" cy="88" r="7" fill="#ff2e63" />
          <circle cx="118" cy="40" r="5" fill="#a855f7" />
          <circle cx="212" cy="52" r="8" fill="#00d4ff" />
          <circle cx="212" cy="52" r="15" fill="none" stroke="#00d4ff" strokeOpacity="0.4" />
          <path
            d="M150 26 l14 6 -14 6 3-6z"
            fill="#ffffff"
            transform="rotate(14 156 32)"
          />
          <rect
            x="64"
            y="72"
            width="112"
            height="28"
            rx="14"
            fill="rgba(5,5,12,0.72)"
            stroke="rgba(0,212,255,0.45)"
          />
          <text
            x="120"
            y="90"
            textAnchor="middle"
            fill="#e5f8ff"
            fontSize="10"
            fontFamily="JetBrains Mono, monospace"
            letterSpacing="2"
          >
            SMART ROUTE
          </text>
        </svg>
      )}

      {motif === 'game' && (
        <svg
          viewBox="0 0 240 120"
          className="relative z-10 h-28 w-56 drop-shadow-[0_0_24px_rgba(255,46,99,0.45)]"
          aria-label={title}
        >
          <line x1="56" y1="98" x2="108" y2="98" stroke="#ff2e63" strokeWidth="3" strokeLinecap="round" />
          <line x1="74" y1="98" x2="74" y2="24" stroke="#ff2e63" strokeWidth="3" strokeLinecap="round" />
          <line x1="74" y1="24" x2="128" y2="24" stroke="#ff2e63" strokeWidth="3" strokeLinecap="round" />
          <line x1="128" y1="24" x2="128" y2="40" stroke="#f5f5f7" strokeWidth="2.5" />
          <circle cx="128" cy="50" r="10" fill="none" stroke="#00d4ff" strokeWidth="2.5" />
          <line x1="128" y1="60" x2="128" y2="82" stroke="#00d4ff" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="128" y1="66" x2="116" y2="75" stroke="#a855f7" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="128" y1="66" x2="140" y2="75" stroke="#a855f7" strokeWidth="2.5" strokeLinecap="round" />
          <text
            x="178"
            y="64"
            textAnchor="middle"
            fill="#ffe4eb"
            fontSize="14"
            fontFamily="JetBrains Mono, monospace"
            letterSpacing="4"
          >
            P _ T _ O _
          </text>
        </svg>
      )}

      {motif === 'robotics' && (
        <svg
          viewBox="0 0 240 120"
          className="relative z-10 h-28 w-56 drop-shadow-[0_0_24px_rgba(168,85,247,0.45)]"
          aria-label={title}
        >
          <rect x="44" y="88" width="54" height="12" rx="4" fill="#a855f7" fillOpacity="0.4" stroke="#a855f7" />
          <line x1="71" y1="88" x2="108" y2="48" stroke="#f5f5f7" strokeWidth="6" strokeLinecap="round" />
          <line x1="108" y1="48" x2="162" y2="34" stroke="#00d4ff" strokeWidth="5" strokeLinecap="round" />
          <line x1="162" y1="34" x2="184" y2="54" stroke="#ff2e63" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M180 54 l14 -6 M180 54 l10 12" stroke="#f5f5f7" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="71" cy="88" r="6" fill="#ff2e63" />
          <circle cx="108" cy="48" r="7" fill="#a855f7" />
          <circle cx="162" cy="34" r="6" fill="#00d4ff" />
        </svg>
      )}

      {motif === 'portfolio' && (
        <svg
          viewBox="0 0 240 120"
          className="relative z-10 h-28 w-56 drop-shadow-[0_0_24px_rgba(200,107,240,0.45)]"
          aria-label={title}
        >
          <ellipse cx="120" cy="60" rx="76" ry="22" fill="none" stroke="#ff2e63" strokeWidth="1.8" transform="rotate(-16 120 60)" />
          <ellipse cx="120" cy="60" rx="76" ry="22" fill="none" stroke="#00d4ff" strokeWidth="1.8" transform="rotate(18 120 60)" />
          <polygon
            points="120,26 150,43 150,77 120,94 90,77 90,43"
            fill="rgba(168,85,247,0.22)"
            stroke="#c86bf0"
            strokeWidth="2"
          />
          <line x1="120" y1="26" x2="120" y2="94" stroke="#00d4ff" strokeOpacity="0.6" />
          <line x1="90" y1="43" x2="150" y2="77" stroke="#ff2e63" strokeOpacity="0.6" />
          <line x1="150" y1="43" x2="90" y2="77" stroke="#a855f7" strokeOpacity="0.6" />
          <circle cx="120" cy="60" r="5" fill="#ffffff" />
        </svg>
      )}
    </div>
  )
}
