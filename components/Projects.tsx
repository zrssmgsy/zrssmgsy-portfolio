import { ExternalLink } from 'lucide-react'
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
    <article
      className={`flex h-full overflow-hidden rounded-2xl border bg-card shadow-md shadow-black/5 transition-shadow hover:shadow-xl hover:shadow-black/10 ${
        featured ? 'border-[#1E3A8A] dark:border-[#60A5FA]' : 'border-border'
      } flex-col`}
    >
      <WindowBar>
        {featured && (
          <span className="ml-auto rounded-full bg-[#1E3A8A] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-white dark:bg-[#60A5FA] dark:text-[#0F172A]">
            Featured
          </span>
        )}
      </WindowBar>

      <div className={featured ? 'grid flex-1 lg:grid-cols-2' : 'flex flex-1 flex-col'}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.image}
          alt={`Screenshot of ${project.title}`}
          width={800}
          height={450}
          loading="lazy"
          className={`w-full border-b border-border object-cover object-top ${
            featured ? 'aspect-video lg:aspect-auto lg:h-full lg:border-b-0 lg:border-r' : 'aspect-video'
          }`}
        />

        <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
          <h3 className={`font-extrabold tracking-tight ${featured ? 'text-2xl sm:text-3xl' : 'text-lg sm:text-xl'}`}>
            {project.title}
          </h3>

          <ul className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <li
                key={t}
                className="rounded-full bg-brand-soft px-2.5 py-1 text-xs font-semibold text-brand"
              >
                {t}
              </li>
            ))}
          </ul>

          <p className="text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
            {project.description}
          </p>

          <div className="mt-auto flex flex-wrap gap-3 pt-2">
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#1E3A8A] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#1e40af] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA] dark:bg-[#60A5FA] dark:text-[#0F172A] dark:hover:bg-[#93C5FD]"
            >
              <ExternalLink className="size-4" aria-hidden="true" />
              Live Demo
              <span className="sr-only"> of {project.title} (opens in new tab)</span>
            </a>
            <a
              href={project.code}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-card px-4 text-sm font-semibold transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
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
  const [featured, ...others] = PROJECTS

  return (
    <section id="projects" className="border-t border-border py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Projects</h2>
        </Reveal>

        <div className="mt-10 flex flex-col gap-6">
          <Reveal>
            <ProjectCard project={featured} featured />
          </Reveal>
          <div className="grid gap-6 md:grid-cols-2">
            {others.map((project, i) => (
              <Reveal key={project.title} delay={i * 0.12} className="h-full">
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
