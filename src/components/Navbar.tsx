import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-[#050509]/85 backdrop-blur-xl'
          : 'bg-[#050509]/45 backdrop-blur-md'
      }`}
    >
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-[5vw] py-3.5"
      >
        <a
          href="#top"
          className="text-sm font-black tracking-[0.14em] text-white no-underline"
        >
          {PROFILE.initials}
          <span className="gradient-text text-lg leading-none">.</span>
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-300 no-underline transition-colors hover:text-[#00d4ff]"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-100 md:hidden"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {/* Mobile drawer */}
      {open && (
        <div className="border-t border-white/10 bg-[#07070f]/95 px-[5vw] py-4 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-zinc-200 no-underline transition-colors hover:bg-white/5 hover:text-[#00d4ff]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
