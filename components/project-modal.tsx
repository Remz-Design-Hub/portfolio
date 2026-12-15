'use client'

import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import type { Project } from '@/lib/cms'
import { ImageSlider } from '@/components/image-slider'

export function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (project && !dialog.open) dialog.showModal()
    if (!project && dialog.open) dialog.close()
  }, [project])

  useEffect(() => {
    if (!project) return
    const root = document.documentElement
    const previous = root.style.overflow
    root.style.overflow = 'hidden'
    return () => {
      root.style.overflow = previous
    }
  }, [project])

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      aria-labelledby="project-modal-title"
      className="m-auto w-[calc(100%-2rem)] max-w-4xl rounded-lg border border-border bg-card p-0 text-card-foreground"
    >
      {project && (
        <div className="flex max-h-[90dvh] flex-col overflow-y-auto">
          <div className="relative aspect-video w-full shrink-0 bg-muted">
            {project.gallery.length > 0 ? (
              <div className="absolute inset-0">
                <ImageSlider images={project.gallery} title={project.title} />
              </div>
            ) : project.embedUrl ? (
              <iframe
                src={project.embedUrl}
                title={`${project.title} media`}
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 size-full"
              />
            ) : null}
          </div>

          <div className="flex flex-col gap-8 p-6 md:p-8">
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-2">
                {project.badge && <p className="text-sm font-semibold text-primary">{project.badge}</p>}
                <h3 id="project-modal-title" className="font-display text-3xl font-bold tracking-tight text-balance">
                  {project.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground text-pretty">{project.summary}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border transition-colors hover:border-foreground"
                aria-label="Close project details"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>

            <dl className="grid gap-4 border-y border-border py-5 text-sm sm:grid-cols-3">
              <div className="flex flex-col gap-1">
                <dt className="text-xs uppercase tracking-widest text-muted-foreground">Category</dt>
                <dd>{project.category}</dd>
              </div>
              {project.role && (
                <div className="flex flex-col gap-1">
                  <dt className="text-xs uppercase tracking-widest text-muted-foreground">Role</dt>
                  <dd>{project.role}</dd>
                </div>
              )}
              <div className="flex flex-col gap-1">
                <dt className="text-xs uppercase tracking-widest text-muted-foreground">Tools</dt>
                <dd>{project.tools.join(', ')}</dd>
              </div>
            </dl>

            <ol className="grid gap-6 md:grid-cols-3">
              {[
                { label: 'Goal', text: project.goal },
                { label: 'Process', text: project.process },
                { label: 'Result', text: project.result },
              ].map((step) => (
                <li key={step.label} className="flex flex-col gap-2">
                  <h4 className="font-display text-lg font-semibold text-primary">{step.label}</h4>
                  <p className="text-sm leading-relaxed text-muted-foreground text-pretty">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      )}
    </dialog>
  )
}
