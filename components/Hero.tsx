'use client'

import { motion } from 'framer-motion'
import { Clock } from 'lucide-react'
import { useEffect, useState } from 'react'
import IdCard from './IdCard'

const PHRASES = ['I build fast websites...', 'I design clean UI...', 'I code with React, PHP & MySQL...']

function useTyping(phrases: string[]) {
  const [text, setText] = useState('')
  const [index, setIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const full = phrases[index]
    let delay = deleting ? 35 : 70

    if (!deleting && text === full) delay = 1600
    else if (deleting && text === '') delay = 400

    const id = window.setTimeout(() => {
      if (!deleting && text === full) setDeleting(true)
      else if (deleting && text === '') {
        setDeleting(false)
        setIndex((i) => (i + 1) % phrases.length)
      } else {
        setText(deleting ? full.slice(0, text.length - 1) : full.slice(0, text.length + 1))
      }
    }, delay)

    return () => window.clearTimeout(id)
  }, [text, deleting, index, phrases])

  return text
}

const timeFormatter = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Manila',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: true,
})

function PhilippinesClock() {
  const [time, setTime] = useState<string | null>(null)

  useEffect(() => {
    const tick = () => setTime(timeFormatter.format(new Date()))
    tick()
    const id = window.setInterval(tick, 1000)
    return () => window.clearInterval(id)
  }, [])

  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-[#1E3A8A] px-3 py-1 text-xs font-medium text-foreground dark:border-[#60A5FA]">
      <Clock className="size-3.5 text-brand" aria-hidden="true" />
      <span>PH Time</span>
      <span aria-hidden="true">•</span>
      <time className="tabular-nums" suppressHydrationWarning>
        {time ?? '--:--:-- --'}
      </time>
    </div>
  )
}

export default function Hero() {
  const typed = useTyping(PHRASES)

  return (
    <section id="top" className="mx-auto max-w-6xl px-4 pb-20 pt-12 sm:px-6 md:pt-16 lg:pb-28">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="flex flex-col items-start gap-5"
        >
          <div className="inline-flex items-center gap-2.5 rounded-full border border-border bg-card px-3.5 py-1.5 text-sm font-medium">
            <span className="live-indicator size-2.5 rounded-full bg-green-500" aria-hidden="true" />
            Open to Internship / Junior Developer Role
          </div>

          <div>
            <h1 className="text-balance text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              <span className="text-3xl sm:text-4xl lg:text-5xl">Hi, I&apos;m</span>{' '}<span className="text-brand"><br />Zoross Magsayo</span>
            </h1>
            <p className="mt-3 text-xl font-semibold text-muted-foreground sm:text-2xl">Aspiring Full-Stack Developer</p>
          </div>

          <p className="h-7 font-mono text-base text-foreground sm:text-lg" aria-label={PHRASES.join(' ')}>
            <span aria-hidden="true">{typed}</span>
            <span className="caret ml-0.5 inline-block h-5 w-0.5 translate-y-1 bg-brand" aria-hidden="true" />
          </p>

          <PhilippinesClock />

          <p className="max-w-lg text-pretty leading-relaxed text-muted-foreground">
            I build fast, clean, and responsive web apps using React, PHP, and MySQL.
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex h-11 items-center rounded-lg bg-[#1E3A8A] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#1e40af] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA] dark:bg-[#60A5FA] dark:text-[#0F172A] dark:hover:bg-[#93C5FD]"
            >
              View My Projects
            </a>
            <a
              href="#contact"
              className="inline-flex h-11 items-center rounded-lg border border-border bg-card px-5 text-sm font-semibold text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
            >
              Contact Me
            </a>
          </div>

          <p className="text-sm font-medium text-muted-foreground">
            3 Projects Completed <span className="mx-2 text-border">|</span> 3 Certificates
          </p>
        </motion.div>

        <div className="flex justify-center lg:justify-end">
          <IdCard />
        </div>
      </div>
    </section>
  )
}
