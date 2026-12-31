'use client'

import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react'
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react'
import { PROJECTS } from '@/lib/data'
import type { Project } from '@/lib/data'
import { GithubIcon } from './Icons'
import Reveal from './Reveal'
import WindowBar from './WindowBar'

type ProjectCardProps = {
  project: Project
  featured?: boolean
}

function ProjectCard({ project, featured = false }: ProjectCardProps) {
  return (
    <article className={`flex h-full flex-col overflow-hidden rounded-2xl border bg-card shadow-xl shadow-black/10 ${featured ? 'border-[#1E3A8A] dark:border-[#60A5FA]' : 'border-border'}`}>
      <WindowBar>
        {featured && (
          <span className="ml-auto rounded-full bg-[#1E3A8A] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-white dark:bg-[#60A5FA] dark:text-[#0F172A]">
            Featured
          </span>
        )}
      </WindowBar>

      <div className="flex flex-1 flex-col">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.image}
          alt={`Screenshot of ${project.title}`}
          width={800}
          height={450}
          loading="lazy"
          className="aspect-video w-full border-b border-border object-cover object-top"
        />

        <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
          <h3 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{project.title}</h3>

          <ul className="flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <li key={tech} className="rounded-full bg-brand-soft px-2.5 py-1 text-xs font-semibold text-brand">
                {tech}
              </li>
            ))}
          </ul>

          <p className="text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">{project.description}</p>

          <div className="mt-auto flex flex-nowrap gap-2 pt-2 sm:gap-3">
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 min-w-0 flex-1 items-center justify-center gap-1 whitespace-nowrap rounded-lg bg-[#1E3A8A] px-2 text-xs font-semibold text-white transition-colors hover:bg-[#1e40af] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA] dark:bg-[#60A5FA] dark:text-[#0F172A] dark:hover:bg-[#93C5FD] sm:flex-none sm:gap-2 sm:px-4 sm:text-sm"
            >
              <ExternalLink className="size-4" aria-hidden="true" />
              Live Demo
              <span className="sr-only"> of {project.title} (opens in new tab)</span>
            </a>
            <a
              href={project.code}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 min-w-0 flex-1 items-center justify-center gap-1 whitespace-nowrap rounded-lg border border-border bg-card px-2 text-xs font-semibold transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA] sm:flex-none sm:gap-2 sm:px-4 sm:text-sm"
            >
              <GithubIcon className="size-4" />
              GitHub Code
              <span className="sr-only"> for {project.title} (opens in new tab)</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  const [activeIndex, setActiveIndex] = useState(0)
  const startX = useRef<number | null>(null)
  const didDrag = useRef(false)
  const projectCount = PROJECTS.length

  function move(direction: number) {
    setActiveIndex((current) => (current + direction + projectCount) % projectCount)
  }

  function relativePosition(index: number) {
    const forward = (index - activeIndex + projectCount) % projectCount
    return forward > projectCount / 2 ? forward - projectCount : forward
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    // Let links keep their native click behavior. Capturing the pointer here
    // can retarget the release and prevent links from opening in a new tab.
    if ((event.target as Element).closest('a')) return
    startX.current = event.clientX
    didDrag.current = false
  }

  function handlePointerUp(event: PointerEvent<HTMLDivElement>) {
    if (startX.current === null) return
    const distance = event.clientX - startX.current
    if (Math.abs(distance) > 45) {
      didDrag.current = true
      move(distance < 0 ? 1 : -1)
    }
    startX.current = null
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'ArrowLeft') move(-1)
    if (event.key === 'ArrowRight') move(1)
  }

  return (
    <section id="projects" className="border-t border-border py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Projects</h2>
        </Reveal>

        <div className="relative mt-10">
          <button
            type="button"
            aria-label="Previous project"
            onClick={() => move(-1)}
            className="absolute left-0 top-1/2 z-20 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-lg transition hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] sm:left-2"
          >
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>

          <div
            className="relative touch-pan-y overflow-hidden"
            aria-label="Projects carousel. Use the arrow keys to change projects."
            tabIndex={0}
            onKeyDown={handleKeyDown}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerCancel={() => { startX.current = null }}
          >
            {PROJECTS.map((project, index) => {
              const offset = relativePosition(index)
              const isActive = offset === 0
              return (
                <div
                  key={project.title}
                  className={`${isActive ? 'relative' : 'absolute'} left-[var(--slide-left-mobile)] top-0 w-[85%] transition-[left,transform,opacity,filter] duration-500 ease-in-out sm:left-[var(--slide-left-desktop)] sm:w-[68%] ${isActive ? 'z-10 opacity-100 blur-0' : 'z-0 h-full cursor-pointer opacity-40 blur-[1.5px]'}`}
                  style={{
                    transform: `translateX(-50%) scale(${isActive ? 1 : 0.95})`,
                    '--slide-left-mobile': `calc(50% + ${offset * 85}%)`,
                    '--slide-left-desktop': `calc(50% + ${offset * 68}%)`,
                  } as CSSProperties}
                  onClick={(event) => {
                    if (didDrag.current) {
                      didDrag.current = false
                      return
                    }
                    if (!isActive && !(event.target instanceof Element && event.target.closest('a'))) {
                      setActiveIndex(index)
                    }
                  }}
                  onKeyDown={(event) => {
                    if (!isActive && (event.key === 'Enter' || event.key === ' ')) {
                      event.preventDefault()
                      setActiveIndex(index)
                    }
                  }}
                  role={!isActive ? 'button' : undefined}
                  tabIndex={!isActive ? 0 : undefined}
                  aria-label={!isActive ? `Show ${project.title}` : undefined}
                >
                  <ProjectCard project={project} featured={index === 0} />
                </div>
              )
            })}
          </div>

          <button
            type="button"
            aria-label="Next project"
            onClick={() => move(1)}
            className="absolute right-0 top-1/2 z-20 flex size-11 translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-lg transition hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] sm:right-2"
          >
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 flex items-center justify-center gap-2" role="group" aria-label="Choose a project">
          {PROJECTS.map((project, index) => (
            <button
              key={project.title}
              type="button"
              aria-label={`Show project ${index + 1}: ${project.title}`}
              aria-current={index === activeIndex ? 'true' : undefined}
              onClick={() => setActiveIndex(index)}
              className={`h-2.5 rounded-full transition-all duration-300 ${index === activeIndex ? 'w-8 bg-[#1E3A8A]' : 'w-2.5 bg-border hover:bg-muted-foreground/50'}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
