import { ArrowUpRight, Mail } from 'lucide-react'

type ContactFooterProps = { name: string; email: string; facebook: string }

export function ContactFooter({ name, email, facebook }: ContactFooterProps) {
  return (
    <footer id="contact" className="border-t border-border/60">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-20 md:px-8">
        <div className="flex flex-col gap-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Contact</p>
          <h2 className="font-display text-4xl font-bold tracking-tight text-balance sm:text-6xl">
            Have a story to animate?
          </h2>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href={`mailto:${email}`}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
          >
            <Mail className="size-4" aria-hidden="true" />
            {email}
          </a>
          <a
            href={facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold transition-colors hover:border-foreground"
          >
            Facebook
            <ArrowUpRight
              className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
        <p className="text-sm text-muted-foreground">
          {'© '}
          {new Date().getFullYear()} {name}
        </p>
      </div>
    </footer>
  )
}
