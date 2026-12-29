import { useState, lazy, Suspense } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  Award,
  BarChart3,
  Brain,
  Code2,
  Cpu,
  Database,
  ExternalLink,
  GitBranch,
  Github,
  Globe,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  Sparkles,
  Terminal,
  X,
  ZoomIn,
} from 'lucide-react'
import {
  CERTIFICATIONS,
  EDUCATION,
  PROFILE,
  PROJECTS,
  SKILLS,
} from './data/portfolioData'
import type { CertificationSlot, ProjectItem, SkillItem } from './data/portfolioData'
import { Navbar } from './components/Navbar'
import { CursorGlow } from './components/CursorGlow'
import { TiltCard } from './components/TiltCard'
import { TypingText } from './components/TypingText'
import { ProjectVisual } from './components/ProjectVisual'
import { ProjectModal } from './components/ProjectModal'
import { ContactSection } from './components/ContactSection'

const DataScienceScene = lazy(() =>
  import('./components/DataScienceScene').then((m) => ({ default: m.DataScienceScene })),
)

function getSkillIcon(name: string) {
  switch (name) {
    case 'Python':
    case 'Java':
      return Terminal
    case 'SQL':
      return Database
    case 'Data Analytics':
    case 'Matplotlib':
      return BarChart3
    case 'Machine Learning':
      return Brain
    case 'NumPy':
    case 'Pandas':
      return Layers
    case 'HTML':
    case 'CSS':
      return Globe
    case 'JavaScript':
      return Code2
    case 'Git & GitHub':
      return GitBranch
    default:
      return Cpu
  }
}

const ACCENT_HEX: Record<SkillItem['accent'], string> = {
  '#ff2e63': 'rgba(255, 46, 99, 0.22)',
  '#00d4ff': 'rgba(0, 212, 255, 0.22)',
  '#a855f7': 'rgba(168, 85, 247, 0.22)',
}

const MARQUEE_ROW_1 = SKILLS.slice(0, 6)
const MARQUEE_ROW_2 = SKILLS.slice(6)

export function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)
  const [selectedCert, setSelectedCert] = useState<CertificationSlot | null>(null)
  const [photoMissing, setPhotoMissing] = useState(false)

  return (
    <div id="top" className="relative min-h-screen bg-[#050509] text-[#f5f5f7]">
      <CursorGlow />
      <Navbar />

      <main className="relative z-10">
        {/* ================= HERO SECTION ================= */}
        <section className="relative flex min-h-[100svh] items-center overflow-hidden px-[5vw] pb-16 pt-24">
          <div className="cyber-grid" aria-hidden="true" />

          {/* Ambient corner neon blooms */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 top-20 h-96 w-96 rounded-full bg-[#ff2e63]/14 blur-[120px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 bottom-12 h-[28rem] w-[28rem] rounded-full bg-[#00d4ff]/14 blur-[130px]"
          />

          <div className="mx-auto grid w-full max-w-[1400px] items-center gap-12 lg:grid-cols-[1.12fr_0.88fr]">
            {/* Left Editorial Copy */}
            <div className="relative z-10">
              <motion.span
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="section-tag"
              >
                Hello, I’m
              </motion.span>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.08 }}
                className="font-serif-display mt-4 text-[clamp(50px,8.5vw,116px)] font-normal leading-[0.94] tracking-[-0.02em] text-white"
              >
                {PROFILE.firstName}
                <br />
                <span className="gradient-text-warm italic pr-2">{PROFILE.lastName}</span>
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.16 }}
                className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-base font-medium text-zinc-200 sm:text-xl"
              >
                <span className="text-zinc-500">—</span>
                <span>{PROFILE.degreeLine}</span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.24 }}
                className="font-mono-label mt-3 text-sm font-medium text-[#00d4ff] sm:text-base"
              >
                <TypingText words={PROFILE.roles} />
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.32 }}
                className="mt-6 text-xl font-semibold tracking-tight text-white sm:text-2xl"
              >
                {PROFILE.headline}
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.38 }}
                className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base"
              >
                {PROFILE.subtitle}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.46 }}
                className="mt-8 flex flex-wrap items-center gap-3"
              >
                <a href="#projects" className="pill-btn pill-btn-primary">
                  View Projects <ArrowUpRight size={16} />
                </a>
                <a href="#contact" className="pill-btn">
                  Contact Me
                </a>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs font-medium text-zinc-300">
                  <GraduationCap size={15} className="text-[#a855f7]" />
                  {PROFILE.institution}
                </span>
              </motion.div>
            </div>

            {/* Right Interactive 3D Data Science Lab + Profile Frame */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="relative flex min-h-[380px] flex-col items-center justify-center sm:min-h-[460px] lg:min-h-[540px]"
            >
              {/* Three.js Canvas */}
              <div className="h-[340px] w-full sm:h-[430px] lg:h-[520px]">
                <Suspense
                  fallback={
                    <div className="flex h-full w-full items-center justify-center">
                      <div className="h-44 w-44 animate-pulse-glow rounded-3xl border border-cyan-400/40 bg-white/5" />
                    </div>
                  }
                >
                  <DataScienceScene />
                </Suspense>
              </div>

              {/* Futuristic 3D Profile Card Overlay */}
              <div className="glass-card relative -mt-12 flex w-full max-w-[350px] items-center gap-4 rounded-2xl border border-white/15 p-3.5 shadow-[0_24px_60px_rgba(0,0,0,0.65)] sm:absolute sm:bottom-2 sm:right-2 sm:mt-0">
                <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-xl border border-[#00d4ff]/50 bg-white shadow-[0_0_24px_rgba(0,212,255,0.28)]">
                  {!photoMissing ? (
                    <img
                      src={PROFILE.photoPath}
                      alt={PROFILE.fullName}
                      onError={() => setPhotoMissing(true)}
                      className="h-full w-full object-cover object-[50%_18%]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#ff2e63]/30 via-[#a855f7]/30 to-[#00d4ff]/30 font-serif-display text-2xl italic text-white">
                      {PROFILE.initials}
                    </div>
                  )}
                </div>
                <div className="min-w-0">
                  <div className="truncate text-xs font-bold uppercase tracking-[0.12em] text-white">
                    {PROFILE.fullName}
                  </div>
                  <div className="mt-0.5 text-[11px] text-zinc-400">
                    {PROFILE.program} · {PROFILE.institution}
                  </div>
                  <div className="mt-1.5 inline-flex items-center gap-1.5 font-mono-label text-[10px] text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                    2nd Year Student
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ================= ABOUT SECTION ================= */}
        <section id="about" className="relative border-t border-white/10 px-[5vw] py-20 sm:py-28">
          <div className="mx-auto max-w-[1400px]">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7 }}
            >
              <span className="section-tag">About Me</span>
              <h2 className="font-serif-display mt-3 text-4xl font-normal leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl">
                Curiosity meets <span className="gradient-text-warm italic">applied data.</span>
              </h2>
            </motion.div>

            <div className="mt-10 grid gap-8 lg:grid-cols-[1.25fr_0.75fr]">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: 0.08 }}
                className="glass-card rounded-3xl p-7 sm:p-10"
              >
                <p className="text-lg leading-relaxed text-zinc-200 sm:text-xl lg:text-2xl">
                  {PROFILE.about}
                </p>

                {/* Honest factual highlights — zero invented stats */}
                <div className="mt-8 grid gap-4 sm:grid-cols-3">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-4">
                    <div className="font-mono-label text-[10px] uppercase tracking-[0.2em] text-[#00d4ff]">
                      Core Skills Listed
                    </div>
                    <div className="font-serif-display mt-1 text-4xl text-white">
                      {SKILLS.length}
                    </div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-4">
                    <div className="font-mono-label text-[10px] uppercase tracking-[0.2em] text-[#ff2e63]">
                      Featured Projects
                    </div>
                    <div className="font-serif-display mt-1 text-4xl text-white">
                      {PROJECTS.length}
                    </div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-4">
                    <div className="font-mono-label text-[10px] uppercase tracking-[0.2em] text-[#a855f7]">
                      Academic Year
                    </div>
                    <div className="font-serif-display mt-1 text-4xl text-white">2nd</div>
                  </div>
                </div>
              </motion.div>

              <motion.ul
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: 0.14 }}
                className="glass-card m-0 list-none divide-y divide-white/10 rounded-3xl p-7 sm:p-8"
              >
                <li className="py-4 first:pt-0">
                  <span className="font-mono-label block text-[10px] uppercase tracking-[0.22em] text-zinc-500">
                    Program
                  </span>
                  <span className="mt-1 block text-base font-medium text-white">
                    {PROFILE.program}
                  </span>
                </li>
                <li className="py-4">
                  <span className="font-mono-label block text-[10px] uppercase tracking-[0.22em] text-zinc-500">
                    Institution
                  </span>
                  <span className="mt-1 block text-base font-medium text-white">
                    {PROFILE.institution}
                  </span>
                </li>
                <li className="py-4">
                  <span className="font-mono-label block text-[10px] uppercase tracking-[0.22em] text-zinc-500">
                    Current Focus
                  </span>
                  <span className="mt-1 block text-base font-medium text-white">
                    Data Science · AI/ML · Python · Web
                  </span>
                </li>
                <li className="py-4 last:pb-0">
                  <span className="font-mono-label block text-[10px] uppercase tracking-[0.22em] text-zinc-500">
                    Availability
                  </span>
                  <span className="mt-1 inline-flex items-center gap-2 text-base font-medium text-emerald-400">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                    {PROFILE.availability}
                  </span>
                </li>
              </motion.ul>
            </div>
          </div>
        </section>

        {/* ================= SKILLS SECTION ================= */}
        <section
          id="skills"
          className="relative border-t border-white/10 bg-[#07070e]/70 px-[5vw] py-20 sm:py-28"
        >
          <div className="mx-auto max-w-[1400px]">
            <div className="grid items-end gap-6 lg:grid-cols-[1fr_1.4fr]">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7 }}
              >
                <span className="section-tag">Skills & Toolkit</span>
                <h2 className="font-serif-display mt-3 text-4xl font-normal leading-[1.02] tracking-tight text-white sm:text-6xl">
                  Tools I build <span className="gradient-text italic">with.</span>
                </h2>
                <p className="mt-3 max-w-md text-sm text-zinc-400 sm:text-base">
                  Focused on practical foundations across programming, data analysis, machine
                  learning, and modern web development.
                </p>
              </motion.div>

              {/* Signature dual-row marquee panel from madhuportfilox */}
              <div className="glass-card overflow-hidden rounded-3xl py-5">
                <div className="marquee-mask">
                  <div className="marquee-track">
                    {[...MARQUEE_ROW_1, ...MARQUEE_ROW_1].map((skill, idx) => (
                      <span
                        key={`${skill.name}-1-${idx}`}
                        className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-zinc-200"
                      >
                        <i
                          className="h-2 w-2 rounded-full"
                          style={{ background: skill.accent, boxShadow: `0 0 10px ${skill.accent}` }}
                        />
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="marquee-mask mt-3">
                  <div className="marquee-track reverse">
                    {[...MARQUEE_ROW_2, ...MARQUEE_ROW_2].map((skill, idx) => (
                      <span
                        key={`${skill.name}-2-${idx}`}
                        className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-zinc-200"
                      >
                        <i
                          className="h-2 w-2 rounded-full"
                          style={{ background: skill.accent, boxShadow: `0 0 10px ${skill.accent}` }}
                        />
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* 12 Interactive 3D Skill Cards (No fabricated proficiency percentages) */}
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {SKILLS.map((skill, idx) => {
                const Icon = getSkillIcon(skill.name)
                return (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.45, delay: Math.min(idx * 0.035, 0.35) }}
                  >
                    <TiltCard
                      glowColor={ACCENT_HEX[skill.accent]}
                      className="h-full rounded-2xl p-5"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div
                          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04]"
                          style={{ color: skill.accent }}
                        >
                          <Icon size={18} />
                        </div>
                        <span className="font-mono-label text-[10px] uppercase tracking-[0.15em] text-zinc-500">
                          {skill.category}
                        </span>
                      </div>

                      <h3 className="mt-4 text-lg font-bold tracking-tight text-white">
                        {skill.name}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{skill.note}</p>

                      {/* Neon focus track — no invented % values */}
                      <div className="mt-5 h-[2px] w-full overflow-hidden rounded-full bg-white/10">
                        <div
                          className="h-full w-full opacity-75"
                          style={{
                            background: `linear-gradient(90deg, ${skill.accent}, transparent)`,
                          }}
                        />
                      </div>
                    </TiltCard>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>

        {/* ================= PROJECTS SECTION ================= */}
        <section
          id="projects"
          className="relative border-t border-white/10 px-[5vw] py-20 sm:py-28"
        >
          <div className="mx-auto max-w-[1400px]">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7 }}
            >
              <span className="section-tag">Selected Work</span>
              <h2 className="font-serif-display mt-3 text-4xl font-normal leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl">
                Projects I’ve <span className="gradient-text-warm italic">built.</span>
              </h2>
            </motion.div>

            {/* Asymmetric editorial grid inspired by madhuportfilox */}
            <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-12">
              {PROJECTS.map((project, idx) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.6, delay: idx * 0.08 }}
                  className={idx % 2 === 1 ? 'lg:mt-16' : ''}
                >
                  <TiltCard
                    glowColor={
                      project.accent === 'crimson'
                        ? 'rgba(255,46,99,0.2)'
                        : project.accent === 'violet'
                          ? 'rgba(168,85,247,0.2)'
                          : 'rgba(0,212,255,0.2)'
                    }
                    className="rounded-3xl p-6 sm:p-7"
                  >
                    <div className="mb-4 flex items-center justify-between gap-2 font-mono-label text-[11px] uppercase tracking-[0.2em] text-zinc-400">
                      <span>
                        {project.index} · {project.category}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-[10px] tracking-[0.14em] text-zinc-300 transition hover:border-[#00d4ff]/60 hover:text-white"
                      >
                        Details
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="block w-full cursor-pointer border-0 bg-transparent p-0 text-left"
                    >
                      <ProjectVisual
                        motif={project.motif}
                        accent={project.accent}
                        title={project.title}
                      />
                    </button>

                    <h3 className="font-serif-display mt-6 text-3xl font-normal tracking-tight text-white sm:text-4xl">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400 sm:text-[15px]">
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] font-medium text-zinc-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 flex flex-wrap gap-3">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="pill-btn pill-btn-primary text-xs"
                        >
                          Live Demo <ExternalLink size={14} />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="pill-btn text-xs"
                        >
                          <Github size={14} /> GitHub
                        </a>
                      )}
                    </div>
                  </TiltCard>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= EDUCATION TIMELINE ================= */}
        <section
          id="education"
          className="relative border-t border-white/10 bg-[#07070e]/70 px-[5vw] py-20 sm:py-28"
        >
          <div className="mx-auto max-w-[1400px]">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7 }}
              className="text-center"
            >
              <span className="section-tag">Education</span>
              <h2 className="font-serif-display mt-3 text-4xl font-normal leading-[1.02] tracking-tight text-white sm:text-6xl">
                Academic <span className="gradient-text italic">journey.</span>
              </h2>
            </motion.div>

            {/* Futuristic Timeline echoing madhuportfilox's vertical line aesthetic */}
            <div className="relative mx-auto mt-14 max-w-4xl space-y-10 pl-8 sm:pl-12">
              <div
                aria-hidden="true"
                className="absolute bottom-2 left-3 top-2 w-px bg-gradient-to-b from-[#ff2e63] via-[#a855f7] to-[#00d4ff] sm:left-4"
              />

              {EDUCATION.map((item, idx) => (
                <motion.div
                  key={item.degree}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.65, delay: idx * 0.08 }}
                  className="relative"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[25px] top-10 h-3.5 w-3.5 rounded-full border-2 border-[#050509] sm:-left-[37px] ${
                      idx === 0
                        ? 'bg-[#00d4ff] shadow-[0_0_16px_rgba(0,212,255,0.9)]'
                        : 'bg-[#ff2e63] shadow-[0_0_16px_rgba(255,46,99,0.9)]'
                    }`}
                  />

                  <div className="glass-card glass-card-hover group overflow-hidden rounded-3xl">
                    {/* Campus Photo Header */}
                    <div className="relative h-52 w-full overflow-hidden border-b border-white/10 sm:h-64">
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#090910] via-[#090910]/25 to-transparent"
                      />
                      <span
                        className={`absolute right-4 top-4 rounded-full border px-3.5 py-1 font-mono-label text-[10px] uppercase tracking-[0.16em] backdrop-blur-md ${
                          idx === 0
                            ? 'border-[#00d4ff]/45 bg-[#050509]/70 text-[#00d4ff]'
                            : 'border-[#ff2e63]/45 bg-[#050509]/70 text-[#ff5fa3]'
                        }`}
                      >
                        {item.period}
                      </span>
                    </div>

                    <div className="p-6 sm:p-8">
                      <div className="flex items-start gap-4">
                        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/12 bg-white/[0.04] text-[#a855f7]">
                          <GraduationCap size={20} />
                        </span>
                        <div>
                          <h3 className="font-serif-display text-3xl font-normal leading-tight text-white sm:text-4xl">
                            {item.degree}
                          </h3>
                          <div className="mt-1 text-base font-medium text-[#ff5fa3]">
                            {item.institution}
                          </div>
                        </div>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
                        {item.detail}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {item.tags.map((t) => (
                          <span
                            key={t}
                            className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-zinc-300"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= CERTIFICATIONS ================= */}
        <section
          id="certifications"
          className="relative border-t border-white/10 px-[5vw] py-20 sm:py-28"
        >
          <div className="mx-auto max-w-[1400px]">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7 }}
            >
              <span className="section-tag">Certifications</span>
              <h2 className="font-serif-display mt-3 text-4xl font-normal leading-[1.02] tracking-tight text-white sm:text-6xl">
                Verified <span className="gradient-text-warm italic">credentials.</span>
              </h2>
              <p className="mt-3 max-w-2xl text-sm text-zinc-400 sm:text-base">
                Click any certificate to inspect the full-resolution image.
              </p>
            </motion.div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {CERTIFICATIONS.map((cert, idx) => (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.08 }}
                >
                  <TiltCard
                    glowColor={
                      idx === 0
                        ? 'rgba(255,46,99,0.22)'
                        : idx === 1
                          ? 'rgba(0,212,255,0.22)'
                          : 'rgba(168,85,247,0.22)'
                    }
                    className="group h-full overflow-hidden rounded-3xl"
                  >
                    <div className="flex h-full flex-col">
                      {cert.imageUrl ? (
                        <button
                          type="button"
                          onClick={() => setSelectedCert(cert)}
                          aria-label={`View full certificate: ${cert.title}`}
                          className="relative aspect-[16/10] w-full cursor-zoom-in overflow-hidden border-0 border-b border-white/10 bg-[#0b0b12] p-0 text-left"
                        >
                          <img
                            src={cert.imageUrl}
                            alt={`${cert.title} — ${cert.issuer}`}
                            loading="lazy"
                            className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                          />
                          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#050509]/75 px-3 py-1 font-mono-label text-[10px] uppercase tracking-[0.14em] text-zinc-100 opacity-90 backdrop-blur-md transition group-hover:border-[#00d4ff]/60 group-hover:text-[#00d4ff]">
                            <ZoomIn size={12} /> View
                          </span>
                        </button>
                      ) : (
                        <div className="p-6 pb-0">
                          <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/12 bg-white/[0.04] text-[#a855f7]">
                            <Sparkles size={18} />
                          </div>
                        </div>
                      )}

                      <div className="flex flex-1 flex-col justify-between p-6">
                        <div>
                          <div className="inline-flex items-center gap-2 font-mono-label text-[10px] uppercase tracking-[0.18em] text-[#00d4ff]">
                            <Award size={13} className="text-[#ff5fa3]" />
                            {cert.date ?? 'Verified'}
                          </div>
                          <h3 className="mt-2.5 text-lg font-semibold leading-snug text-white">
                            {cert.title}
                          </h3>
                          <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                            {cert.issuer}
                          </p>
                          {cert.credentialId && (
                            <p className="mt-2 font-mono-label text-[10px] text-zinc-500">
                              ID: {cert.credentialId}
                            </p>
                          )}
                        </div>

                        <div className="mt-5 flex items-center justify-between gap-2 border-t border-white/10 pt-4 font-mono-label text-[10px] uppercase tracking-[0.18em]">
                          <span className="text-emerald-400">
                            {cert.status === 'added' ? 'Verified Credential' : 'Placeholder'}
                          </span>
                          {cert.credentialUrl && (
                            <a
                              href={cert.credentialUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-zinc-200 no-underline hover:text-[#00d4ff]"
                            >
                              Verify ↗
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= CONTACT SECTION ================= */}
        <ContactSection />
      </main>

      {/* ================= FOOTER (matching madhuportfilox) ================= */}
      <footer className="relative z-10 border-t border-white/10 px-[5vw] py-12 text-xs text-zinc-400">
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-4 py-1.5 font-mono-label text-[10px] uppercase tracking-[0.18em] text-zinc-200">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
            {PROFILE.availability}
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            <div>
              <b className="mb-3 block text-[11px] uppercase tracking-[0.22em] text-white">
                General
              </b>
              <div className="flex flex-col gap-1.5">
                <a href="#top" className="text-zinc-400 no-underline hover:text-[#00d4ff]">
                  Home
                </a>
                <a href="#about" className="text-zinc-400 no-underline hover:text-[#00d4ff]">
                  About
                </a>
                <a href="#skills" className="text-zinc-400 no-underline hover:text-[#00d4ff]">
                  Skills
                </a>
                <a href="#projects" className="text-zinc-400 no-underline hover:text-[#00d4ff]">
                  Projects
                </a>
              </div>
            </div>

            <div>
              <b className="mb-3 block text-[11px] uppercase tracking-[0.22em] text-white">
                Details
              </b>
              <div className="flex flex-col gap-1.5">
                <a href="#education" className="text-zinc-400 no-underline hover:text-[#00d4ff]">
                  Education
                </a>
                <a
                  href="#certifications"
                  className="text-zinc-400 no-underline hover:text-[#00d4ff]"
                >
                  Certifications
                </a>
                <a href="#contact" className="text-zinc-400 no-underline hover:text-[#00d4ff]">
                  Contact
                </a>
              </div>
            </div>

            <div>
              <b className="mb-3 block text-[11px] uppercase tracking-[0.22em] text-white">
                Connect
              </b>
              <div className="flex flex-col gap-1.5">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-zinc-400 no-underline hover:text-[#00d4ff]"
                >
                  <Linkedin size={13} /> LinkedIn
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-zinc-400 no-underline hover:text-[#00d4ff]"
                >
                  <Github size={13} /> GitHub
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 text-zinc-400 no-underline hover:text-[#00d4ff]"
                >
                  <Mail size={13} /> Email
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-white/10 pt-6 font-mono-label text-[10px] uppercase tracking-[0.18em] text-zinc-500">
            © {new Date().getFullYear()} {PROFILE.fullName} · {PROFILE.institution}
          </div>
        </div>
      </footer>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />

      {/* Certificate Lightbox Modal */}
      <AnimatePresence>
        {selectedCert?.imageUrl && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selectedCert.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-[110] flex items-center justify-center overflow-y-auto bg-black/85 p-4 backdrop-blur-md sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card relative w-full max-w-4xl overflow-hidden rounded-3xl border border-white/15 p-4 shadow-2xl sm:p-6"
            >
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate preview"
                className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#050509]/80 text-white transition hover:border-[#ff2e63]/60"
              >
                <X size={18} />
              </button>
              <img
                src={selectedCert.imageUrl}
                alt={`${selectedCert.title} — ${selectedCert.issuer}`}
                className="h-auto max-h-[75vh] w-full rounded-2xl object-contain"
              />
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 px-1">
                <div>
                  <h3 className="text-base font-semibold text-white">{selectedCert.title}</h3>
                  <p className="text-xs text-zinc-400">
                    {selectedCert.issuer}
                    {selectedCert.date ? ` · ${selectedCert.date}` : ''}
                    {selectedCert.credentialId ? ` · ID: ${selectedCert.credentialId}` : ''}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
