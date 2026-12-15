import type { CSSProperties } from 'react'
import { ArrowDown, Play } from 'lucide-react'

type HeroProps = {
  name: string
  positioning: string
  availability: string
  pitch: string
}

const ghostFrames = [
  { from: '-4.5rem', opacity: 0.12 },
  { from: '-3rem', opacity: 0.2 },
  { from: '-1.5rem', opacity: 0.32 },
]

export function Hero({ name, positioning, availability, pitch }: HeroProps) {
  return (
    <section id="top" className="mx-auto max-w-6xl px-5 pb-20 pt-16 md:px-8 md:pb-28 md:pt-28">
      <p
        className="rise-in inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-foreground"
        style={{ animationDelay: '0ms' }}
      >
        <span className="relative flex size-2" aria-hidden="true">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60 motion-reduce:hidden" />
          <span className="relative inline-flex size-2 rounded-full bg-primary" />
        </span>
        {availability}
      </p>

      <h1 className="relative mt-8 font-display text-5xl font-bold leading-none tracking-tight text-balance sm:text-7xl lg:text-8xl">
        {ghostFrames.map((frame) => (
          <span
            key={frame.from}
            aria-hidden="true"
            className="onion-ghost pointer-events-none absolute inset-0 text-primary"
            style={{ '--onion-from': frame.from, '--onion-opacity': frame.opacity } as CSSProperties}
          >
            {name}
          </span>
        ))}
        <span className="relative">{name}</span>
      </h1>

      <p
        className="rise-in mt-6 font-display text-xl font-medium text-primary text-balance sm:text-2xl"
        style={{ animationDelay: '250ms' }}
      >
        {positioning}
      </p>

      <p
        className="rise-in mt-5 max-w-xl text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg"
        style={{ animationDelay: '400ms' }}
      >
        {pitch}
      </p>

      <div className="rise-in mt-10 flex flex-wrap gap-3" style={{ animationDelay: '550ms' }}>
        <a
          href="#showreel"
          className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
        >
          <Play className="size-4 fill-current" aria-hidden="true" />
          Watch Showreel
        </a>
        <a
          href="#work"
          className="group inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold transition-colors hover:border-foreground"
        >
          Explore Work
          <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}
