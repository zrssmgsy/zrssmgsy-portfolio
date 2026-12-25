'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { Check, Copy, MapPin, Mail } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { PROFILE } from '@/lib/data'
import { GithubIcon, LinkedinIcon } from './Icons'
import Reveal from './Reveal'

const buttonBase =
  'inline-flex h-12 items-center gap-2.5 rounded-lg px-5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]'
const primary = `${buttonBase} bg-[#1E3A8A] text-white hover:bg-[#1e40af] dark:bg-[#60A5FA] dark:text-[#0F172A] dark:hover:bg-[#93C5FD]`

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current)
    }
  }, [])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
    } catch {
      const input = document.createElement('textarea')
      input.value = PROFILE.email
      document.body.appendChild(input)
      input.select()
      document.execCommand('copy')
      document.body.removeChild(input)
    }
    setCopied(true)
    if (timer.current) window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="contact" className="border-t border-border py-20 sm:py-24">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-4 text-center sm:px-6">
        <Reveal className="flex flex-col items-center gap-8">
          <h2 className="text-balance text-4xl font-extrabold tracking-tight sm:text-5xl">Let&apos;s Work Together</h2>

          <div className="flex flex-wrap justify-center gap-3">
            <button type="button" onClick={copyEmail} className={primary} aria-label={`Copy email address ${PROFILE.email}`}>
              {copied ? <Check className="size-4" aria-hidden="true" /> : <Mail className="size-4" aria-hidden="true" />}
              <span>{copied ? 'Copied!' : PROFILE.email}</span>
              {!copied && <Copy className="size-4 opacity-70" aria-hidden="true" />}
            </button>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className={`${buttonBase} border border-border bg-card hover:bg-muted`}
            >
              <GithubIcon className="size-4" />
              GitHub
              <span className="sr-only"> (opens in new tab)</span>
            </a>

            <a
              // TODO: PASTE YOUR LINKEDIN LINK HERE - Replace "#" with your LinkedIn link
              href={PROFILE.linkedin}
              className={`${buttonBase} border border-border bg-card hover:bg-muted`}
            >
              <LinkedinIcon className="size-4" />
              LinkedIn
            </a>
          </div>

          <p className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <MapPin className="size-4 text-brand" aria-hidden="true" />
            {PROFILE.location}
          </p>
        </Reveal>
      </div>

      <div role="status" aria-live="polite" className="pointer-events-none fixed bottom-6 left-1/2 z-[95] -translate-x-1/2">
        <AnimatePresence>
          {copied && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-2 rounded-lg bg-[#111827] px-4 py-2.5 text-sm font-semibold text-white shadow-lg ring-1 ring-white/15 dark:bg-white dark:text-[#111827]"
            >
              <Check className="size-4 text-green-400 dark:text-green-600" aria-hidden="true" />
              Email Copied!
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
