const links = [
  { href: '#showreel', label: 'Showreel' },
  { href: '#work', label: 'Work' },
  { href: '#about', label: 'About' },
]

export function SiteHeader({ email }: { email: string }) {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8">
        <a href="#top" className="font-display text-lg font-bold tracking-tight">
          Remie<span className="text-primary">.</span>
        </a>
        <nav aria-label="Primary" className="flex items-center gap-6 text-sm">
          <ul className="hidden items-center gap-6 text-muted-foreground sm:flex">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition-colors hover:text-foreground">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={`mailto:${email}`}
            className="rounded-full border border-border px-4 py-1.5 font-medium transition-colors hover:border-primary hover:text-primary"
          >
            Hire me
          </a>
        </nav>
      </div>
    </header>
  )
}
