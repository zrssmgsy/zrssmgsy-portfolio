import { SKILLS } from '@/lib/data'
import Reveal from './Reveal'

export default function Skills() {
  return (
    <section id="skills" className="border-t border-border bg-muted/50 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Skills</h2>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {SKILLS.map((group, i) => (
            <Reveal key={group.group} delay={i * 0.12}>
              <div className="h-full rounded-2xl border border-border bg-card p-6">
                <h3 className="text-sm font-bold uppercase tracking-widest text-brand">{group.group}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-border bg-background px-3.5 py-1.5 text-sm font-medium"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
