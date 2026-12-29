import { useState } from 'react'
import type { FormEvent } from 'react'
import { motion } from 'framer-motion'
import { Check, Copy, Github, Linkedin, Mail, Send } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'

export function ContactSection() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<'idle' | 'opened' | 'error'>('idle')
  const [copied, setCopied] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus('error')
      return
    }
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`)
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`,
    )
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`
    setStatus('opened')
  }

  const handleCopy = async () => {
    const composed = `Hi Rama Chandra Varma,\n\n${message || 'I would love to connect regarding a project or internship opportunity.'}\n\n— ${name || 'Visitor'} (${email || 'your-email'})`
    try {
      await navigator.clipboard.writeText(composed)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section
      id="contact"
      className="relative z-10 border-t border-white/10 px-[5vw] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1400px]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <span className="section-tag">Contact</span>
          <h2 className="font-serif-display mt-4 text-5xl font-normal leading-[0.98] tracking-tight text-white sm:text-7xl lg:text-8xl">
            Let’s build <span className="gradient-text italic">something.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm text-zinc-400 sm:text-base">
            Open to collaborating on Data Science, Python, AI/ML, and web projects — or connecting
            about learning and internship opportunities.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pill-btn"
            >
              <Linkedin size={16} className="text-[#00d4ff]" /> LinkedIn
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pill-btn"
            >
              <Github size={16} className="text-[#a855f7]" /> GitHub
            </a>
            <a href={`mailto:${PROFILE.email}`} className="pill-btn">
              <Mail size={16} className="text-[#ff2e63]" /> {PROFILE.email}
            </a>
          </div>
          {PROFILE.emailIsPlaceholder && (
            <p className="mt-3 font-mono-label text-[11px] text-zinc-500">
              Editable placeholder: replace <code>email</code> inside{' '}
              <code>src/data/portfolioData.ts</code> with your real address.
            </p>
          )}
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="glass-card mx-auto mt-12 max-w-2xl rounded-3xl p-6 sm:p-9"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="font-mono-label text-[11px] uppercase tracking-[0.2em] text-zinc-400">
                Your Name
              </span>
              <input
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value)
                  if (status !== 'idle') setStatus('idle')
                }}
                placeholder="Jane Doe"
                className="mt-2 w-full rounded-xl border border-white/12 bg-[#07070d]/90 px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-[#00d4ff]/60"
              />
            </label>

            <label className="block">
              <span className="font-mono-label text-[11px] uppercase tracking-[0.2em] text-zinc-400">
                Your Email
              </span>
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (status !== 'idle') setStatus('idle')
                }}
                placeholder="jane@example.com"
                className="mt-2 w-full rounded-xl border border-white/12 bg-[#07070d]/90 px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-[#a855f7]/60"
              />
            </label>
          </div>

          <label className="mt-5 block">
            <span className="font-mono-label text-[11px] uppercase tracking-[0.2em] text-zinc-400">
              Message
            </span>
            <textarea
              rows={4}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value)
                if (status !== 'idle') setStatus('idle')
              }}
              placeholder="Tell me about your project, idea, or opportunity..."
              className="mt-2 w-full resize-none rounded-xl border border-white/12 bg-[#07070d]/90 px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-[#ff2e63]/60"
            />
          </label>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button type="submit" className="pill-btn pill-btn-primary">
              <Send size={15} /> Send via Email App
            </button>
            <button type="button" onClick={handleCopy} className="pill-btn">
              {copied ? <Check size={15} className="text-emerald-400" /> : <Copy size={15} />}
              {copied ? 'Message Copied' : 'Copy Message'}
            </button>
          </div>

          <p className="mt-4 text-xs text-zinc-500">
            Email-based fallback: submitting opens your default mail client pre-filled with your
            message (no fake backend required).
          </p>

          {status === 'error' && (
            <p className="mt-3 text-xs font-medium text-[#ff2e63]">
              Please fill in your name, email, and message before sending.
            </p>
          )}
          {status === 'opened' && (
            <p className="mt-3 text-xs font-medium text-emerald-400">
              Your email client should open with this draft ready to send.
            </p>
          )}
        </motion.form>
      </div>
    </section>
  )
}
