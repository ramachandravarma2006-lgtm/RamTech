import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Github, X } from 'lucide-react'
import type { ProjectItem } from '../data/portfolioData'
import { ProjectVisual } from './ProjectVisual'

export function ProjectModal({
  project,
  onClose,
}: {
  project: ProjectItem | null
  onClose: () => void
}) {
  useEffect(() => {
    if (!project) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-black/80 px-4 py-10 backdrop-blur-md sm:py-16"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card relative w-full max-w-2xl rounded-3xl border border-white/15 p-6 shadow-2xl sm:p-9"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-200 transition hover:border-[#ff2e63]/60 hover:text-white"
            >
              <X size={18} />
            </button>

            <div className="font-mono-label text-[11px] uppercase tracking-[0.22em] text-[#00d4ff]">
              {project.index} · {project.category}
            </div>

            <h3 className="font-serif-display mt-2 pr-12 text-4xl font-normal tracking-tight text-white sm:text-5xl">
              {project.title}
            </h3>

            <div className="mt-5">
              <ProjectVisual motif={project.motif} accent={project.accent} title={project.title} />
            </div>

            <p className="mt-6 text-[15px] leading-relaxed text-zinc-300 sm:text-base">
              {project.description}
            </p>

            <div className="mt-6">
              <h4 className="font-mono-label text-[11px] uppercase tracking-[0.2em] text-zinc-400">
                Highlights
              </h4>
              <ul className="mt-3 space-y-2 pl-5 text-sm text-zinc-300">
                {project.highlights.map((item) => (
                  <li key={item} className="marker:text-[#ff2e63]">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-white/12 bg-white/5 px-3 py-1 text-xs font-medium text-zinc-200"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pill-btn pill-btn-primary"
                >
                  Live Demo <ArrowUpRight size={16} />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pill-btn"
                >
                  <Github size={16} /> View on GitHub
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
