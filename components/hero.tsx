import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

export function Hero() {
  return (
    <section className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-12 md:grid-cols-2 md:py-20 lg:gap-16">
      <div className="flex flex-col gap-6">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">Botanical skincare</p>
        <h1 className="text-balance font-serif text-5xl leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
          Skin that feels like a slow morning.
        </h1>
        <p className="max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
          Gentle, plant-powered formulas developed with dermatologists. No fragrance, no fillers — just what your skin
          needs to feel calm, soft and radiant.
        </p>
        <div className="flex flex-wrap items-center gap-4 pt-2">
          <a
            href="#shop"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-7 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Shop the collection
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
          <a href="#ritual" className="text-sm font-medium underline underline-offset-4 hover:text-accent">
            Find your ritual
          </a>
        </div>
        <dl className="mt-6 grid max-w-md grid-cols-3 gap-6 border-t border-border pt-6">
          <div>
            <dt className="text-xs text-muted-foreground">Natural origin</dt>
            <dd className="font-serif text-2xl">98%</dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Happy customers</dt>
            <dd className="font-serif text-2xl">120k+</dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Avg. rating</dt>
            <dd className="font-serif text-2xl">4.9</dd>
          </div>
        </dl>
      </div>
      <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-card">
        <Image
          src="/images/hero.png"
          alt="Amber serum bottle and cream jar on a stone pedestal in soft morning light"
          fill
          priority
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
    </section>
  )
}
