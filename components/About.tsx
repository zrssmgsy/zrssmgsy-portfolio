import { Download } from 'lucide-react'
import { PROFILE } from '@/lib/data'
import Reveal from './Reveal'
import WindowBar from './WindowBar'

const HIGHLIGHTS = [
  { value: '3+', label: 'Projects Built' },
  { value: '3', label: 'Certificates' },
  { value: 'Full-Stack', label: 'Focus' },
]

export default function About() {
  return (
    <section id="about" className="border-t border-border py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">About Me</h2>
        </Reveal>

        <div className="mt-10 grid items-center gap-10 md:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="mx-auto w-full max-w-sm overflow-hidden rounded-2xl border border-border bg-card shadow-lg shadow-black/10 md:max-w-none">
              <WindowBar />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={PROFILE.photo}
                alt="Zoross Magsayo smiling at the camera"
                width={640}
                height={720}
                loading="lazy"
                className="aspect-[4/4.5] w-full object-cover object-top"
              />
            </div>
          </Reveal>

          <Reveal delay={0.15} className="flex flex-col gap-6">
            <p className="text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              I am an aspiring Full-Stack Developer from Gitagum, Misamis Oriental. I started coding with HTML, CSS, and
              JavaScript, and now I build full-stack applications using React, PHP, and MySQL. I enjoy turning ideas into
              real, working websites that are fast, clean, and easy to use. My goal is to join a company where I can grow
              as a developer and contribute to real projects.
            </p>

            <ul className="grid grid-cols-3 gap-3">
              {HIGHLIGHTS.map((item) => (
                <li
                  key={item.label}
                  className="rounded-xl border border-border bg-card px-2 py-4 text-center"
                >
                  <p className="text-lg font-extrabold text-brand sm:text-xl">{item.value}</p>
                  <p className="mt-1 text-xs font-medium text-muted-foreground sm:text-sm">{item.label}</p>
                </li>
              ))}
            </ul>

            <div>
              <a
                // TODO: PASTE YOUR CV LINK HERE - Replace "#" with your CV link
                href={PROFILE.cv}
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#1E3A8A] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#1e40af] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA] dark:bg-[#60A5FA] dark:text-[#0F172A] dark:hover:bg-[#93C5FD]"
              >
                <Download className="size-4" aria-hidden="true" />
                Download CV
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
