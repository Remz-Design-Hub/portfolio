'use client'

import { useState } from 'react'
import type { Project } from '@/lib/cms'
import { SectionHeading } from '@/components/section-heading'
import { ProjectCard } from '@/components/project-card'
import { ProjectModal } from '@/components/project-modal'

const filters = [
  { id: 'all', label: 'All' },
  { id: 'animation', label: '2D/3D Animation' },
  { id: 'design', label: 'Graphic Design' },
] as const

type FilterId = (typeof filters)[number]['id']

function matches(project: Project, filter: FilterId) {
  if (filter === 'all') return true
  if (filter === 'design') return project.category === 'Graphic Design'
  return project.category !== 'Graphic Design'
}

export function WorkSection({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<FilterId>('all')
  const [active, setActive] = useState<Project | null>(null)
  const visible = projects.filter((project) => matches(project, filter))

  return (
    <section id="work" aria-labelledby="work-title" className="scroll-mt-20 border-t border-border/60">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading id="work-title" eyebrow="Selected Work" title="Stories, films & identities." />
          <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
            {filters.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={filter === item.id}
                onClick={() => setFilter(item.id)}
                className="rounded-full border border-border px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {visible.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} onOpen={() => setActive(project)} />
            </li>
          ))}
        </ul>
      </div>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </section>
  )
}
