import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

export function Hero() {
  return (
    <section className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-2 md:items-center md:py-20">
      <div className="flex flex-col gap-7 md:pr-8">
        <p className="text-xs tracking-[0.3em] text-accent uppercase">Autumn / Winter 2026</p>
        <h1 className="font-serif text-5xl leading-[1.05] text-balance md:text-7xl">
          Quiet pieces, <em className="text-accent">made to stay.</em>
        </h1>
        <p className="max-w-md leading-relaxed text-pretty text-muted-foreground">
          Softly tailored silhouettes in linen, silk and cashmere. Designed in small runs for women who dress with
          intention.
        </p>
        <div className="flex flex-wrap gap-4">
          <a
            href="#new"
            className="inline-flex items-center gap-2 bg-primary px-7 py-3.5 text-xs tracking-[0.2em] text-primary-foreground uppercase transition-opacity hover:opacity-90"
          >
            Shop new in <ArrowRight className="size-4" />
          </a>
          <a
            href="#lookbook"
            className="inline-flex items-center border border-foreground px-7 py-3.5 text-xs tracking-[0.2em] uppercase transition-colors hover:bg-foreground hover:text-background"
          >
            View lookbook
          </a>
        </div>
      </div>

      <div className="relative aspect-[4/5] overflow-hidden bg-card">
        <Image
          src="/images/hero.png"
          alt="Model in an ivory linen dress with a camel coat draped over her shoulders"
          fill
          priority
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
    </section>
  )
}
