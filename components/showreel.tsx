'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Play } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'

export function Showreel({ url }: { url: string }) {
  const [playing, setPlaying] = useState(false)

  return (
    <section id="showreel" className="scroll-mt-20 border-t border-border/60">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8">
        <SectionHeading eyebrow="Showreel" title="The best frames, in one reel." />
        <div className="relative mt-10 aspect-video w-full overflow-hidden rounded-lg border border-border bg-card">
          {playing ? (
            <iframe
              src={url}
              title="Remie T. Arcayos showreel"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 size-full"
            />
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              className="group absolute inset-0 flex size-full items-center justify-center"
              aria-label="Play showreel"
            >
              <Image
                src="/images/showreel-poster.png"
                alt=""
                fill
                sizes="(min-width: 1152px) 1088px, 100vw"
                className="object-cover opacity-70 transition duration-500 group-hover:scale-[1.02] group-hover:opacity-90"
                priority
              />
              <span className="relative flex size-20 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-2xl transition-transform group-hover:scale-110">
                <Play className="ml-1 size-8 fill-current" aria-hidden="true" />
              </span>
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
