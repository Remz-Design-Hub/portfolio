'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight, Loader2 } from 'lucide-react'

function driveFallback(src: string) {
  const id = src.match(/googleusercontent\.com\/d\/([\w-]+)/)?.[1]
  return id ? `https://drive.google.com/thumbnail?id=${id}&sz=w2000` : null
}

function SlideImage({ src, alt }: { src: string; alt: string }) {
  const [currentSrc, setCurrentSrc] = useState(src)
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading')

  return (
    <>
      {status === 'loading' && (
        <Loader2 className="absolute size-8 animate-spin text-muted-foreground" aria-hidden="true" />
      )}
      {status === 'error' && <p className="absolute text-sm text-muted-foreground">Image unavailable</p>}
      {/* eslint-disable-next-line @next/next/no-img-element -- remote Google Drive images */}
      <img
        src={currentSrc || '/placeholder.svg'}
        alt={alt}
        referrerPolicy="no-referrer"
        onLoad={() => setStatus('loaded')}
        onError={() => {
          // Google throttles bursts of hotlinked requests; Drive's thumbnail endpoint serves the same file.
          const fallback = driveFallback(src)
          if (fallback && currentSrc !== fallback) setCurrentSrc(fallback)
          else setStatus('error')
        }}
        className={`h-full w-full object-contain transition-opacity duration-300 ${status === 'loaded' ? 'opacity-100' : 'opacity-0'}`}
      />
    </>
  )
}

export function ImageSlider({ images, title }: { images: string[]; title: string }) {
  const [index, setIndex] = useState(0)
  const total = images.length
  const hasMany = total > 1

  const go = (delta: number) => setIndex((current) => (current + delta + total) % total)

  return (
    <div
      className="relative flex h-full w-full items-center justify-center bg-muted"
      role="region"
      aria-roledescription="carousel"
      aria-label={`${title} gallery`}
      tabIndex={hasMany ? 0 : undefined}
      onKeyDown={(event) => {
        if (!hasMany) return
        if (event.key === 'ArrowRight') go(1)
        if (event.key === 'ArrowLeft') go(-1)
      }}
    >
      <SlideImage key={images[index]} src={images[index]} alt={`${title} — image ${index + 1} of ${total}`} />

      {hasMany && (
        <>
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/80 text-foreground backdrop-blur transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next image"
            className="absolute right-3 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/80 text-foreground backdrop-blur transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
          <p
            className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-background/80 px-3 py-1 font-mono text-xs text-foreground backdrop-blur"
            aria-live="polite"
          >
            {index + 1} / {total}
          </p>
        </>
      )}

      {images.slice(index + 1, index + 3).map((src) => (
        <link key={src} rel="preload" as="image" href={src} />
      ))}
    </div>
  )
}
