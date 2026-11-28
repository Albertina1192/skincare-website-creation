import Image from 'next/image'

const stats = [
  { value: '12', label: 'Small-batch ateliers' },
  { value: '86%', label: 'Natural & recycled fibres' },
  { value: '1 yr', label: 'Free repairs' },
]

export function Editorial() {
  return (
    <section id="lookbook" className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-2 md:items-center md:gap-16">
      <div className="relative aspect-[4/5] overflow-hidden bg-card md:order-2">
        <Image
          src="/images/editorial.png"
          alt="Model in a terracotta silk blouse and cream trousers seated in a sunlit courtyard"
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-col gap-6">
        <p className="text-xs tracking-[0.3em] text-accent uppercase">The Lookbook</p>
        <h2 className="font-serif text-4xl leading-tight text-balance md:text-5xl">
          Dressed for long afternoons in the South
        </h2>
        <p className="leading-relaxed text-pretty text-muted-foreground">
          Our new collection was shot in a quiet courtyard outside Marseille. Fluid silk, crisp linen and warm earthen
          tones that move easily from a morning market to dinner under the stars.
        </p>
        <p className="leading-relaxed text-pretty text-muted-foreground">
          Every piece is cut in limited runs by family-owned ateliers in Portugal and Italy, so it&apos;s made with care
          and built to be worn season after season.
        </p>
        <dl className="mt-4 grid grid-cols-3 gap-6 border-t border-border pt-8">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse gap-1">
              <dt className="text-xs text-muted-foreground">{s.label}</dt>
              <dd className="font-serif text-3xl md:text-4xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
