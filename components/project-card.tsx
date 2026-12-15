import Image from 'next/image'
import { ArrowUpRight, Trophy } from 'lucide-react'
import type { Project } from '@/lib/cms'

export function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      className="group flex w-full flex-col gap-4 text-left"
    >
      <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-border bg-card">
        <Image
          src={project.cover}
          alt={`${project.title} cover`}
          fill
          sizes="(min-width: 768px) 540px, 100vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        {project.badge && (
          <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
            <Trophy className="size-3.5" aria-hidden="true" />
            {project.badge}
          </span>
        )}
      </div>
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
            {project.category}
            <span aria-hidden="true"> · </span>
            {project.tools.join(', ')}
          </p>
          <h3 className="font-display text-2xl font-bold tracking-tight">{project.title}</h3>
          <p className="text-sm leading-relaxed text-muted-foreground text-pretty">{project.summary}</p>
        </div>
        <span className="mt-1 flex size-10 shrink-0 items-center justify-center rounded-full border border-border transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
          <ArrowUpRight className="size-5" aria-hidden="true" />
        </span>
      </div>
    </button>
  )
}
