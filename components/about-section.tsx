import { Content } from 'v0-cms/react'
import { SectionHeading } from '@/components/section-heading'

export function AboutSection({ bio, tools }: { bio: string; tools: string[] }) {
  return (
    <section id="about" className="scroll-mt-20 border-t border-border/60">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-2 md:px-8">
        <div className="flex flex-col gap-6">
          <SectionHeading eyebrow="About" title="Animator by training, storyteller by habit." />
          <Content
            markdown={bio}
            className="flex flex-col gap-4 text-base leading-relaxed text-muted-foreground text-pretty"
          />
        </div>
        <div className="flex flex-col gap-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Creative Toolkit</p>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-2 lg:grid-cols-3">
            {tools.map((tool) => (
              <li
                key={tool}
                className="rounded-lg border border-border bg-card px-4 py-3 text-sm font-medium transition-colors hover:border-primary hover:text-primary"
              >
                {tool}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
