'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { X, ZoomIn } from 'lucide-react'
import { useEffect, useState } from 'react'
import { CERTIFICATES } from '@/lib/data'
import type { Certificate } from '@/lib/data'
import Reveal from './Reveal'

export default function Certificates() {
  const [active, setActive] = useState<Certificate | null>(null)

  useEffect(() => {
    if (!active) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [active])

  return (
    <section id="certificates" className="border-t border-border bg-muted/50 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Certificates</h2>
        </Reveal>

        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {CERTIFICATES.map((cert, i) => (
            <li key={cert.title}>
              <Reveal delay={i * 0.12} className="h-full">
                <button
                  type="button"
                  onClick={() => setActive(cert)}
                  aria-label={`View ${cert.title} certificate full size`}
                  className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-border bg-card text-left transition-shadow hover:shadow-xl hover:shadow-black/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
                >
                  <div className="relative border-b border-border bg-white">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={cert.image}
                      alt={`${cert.title} certificate`}
                      width={600}
                      height={420}
                      loading="lazy"
                      className="aspect-[10/7] w-full object-contain"
                    />
                    <span className="absolute right-3 top-3 flex size-8 items-center justify-center rounded-full bg-[#1E3A8A] text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                      <ZoomIn className="size-4" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="flex flex-col gap-1.5 p-5">
                    <h3 className="font-bold">{cert.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{cert.description}</p>
                  </div>
                </button>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={active.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 p-4"
          >
            <button
              type="button"
              aria-label="Close certificate"
              onClick={() => setActive(null)}
              className="absolute right-4 top-4 flex size-10 items-center justify-center rounded-full bg-white text-[#111827] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={active.image}
              alt={`${active.title} certificate, full size`}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] max-w-full rounded-lg bg-white object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
