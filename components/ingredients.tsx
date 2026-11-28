import Image from 'next/image'

const ingredients = [
  { name: 'Colloidal oat', benefit: 'Soothes redness and supports a resilient barrier.' },
  { name: 'Rosehip oil', benefit: 'Rich in vitamins A and C to even tone and texture.' },
  { name: 'Aloe vera', benefit: 'Delivers deep, cooling hydration without heaviness.' },
  { name: 'Chamomile', benefit: 'Calms sensitive skin with natural antioxidants.' },
]

export function Ingredients() {
  return (
    <section id="ingredients" className="mx-auto grid max-w-7xl scroll-mt-16 items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28 lg:gap-20">
      <div className="relative aspect-square overflow-hidden rounded-[2rem] bg-card">
        <Image
          src="/images/ingredients.png"
          alt="Aloe leaves, chamomile flowers, rosehip berries and oats arranged on linen"
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">What&apos;s inside</p>
        <h2 className="mt-3 text-balance font-serif text-4xl tracking-tight md:text-5xl">
          Ingredients you can pronounce.
        </h2>
        <p className="mt-5 max-w-md leading-relaxed text-muted-foreground">
          Every formula starts in the garden. We source traceable botanicals and pair them with proven actives at
          effective, skin-friendly concentrations.
        </p>
        <dl className="mt-10 divide-y divide-border border-y border-border">
          {ingredients.map((i) => (
            <div key={i.name} className="grid gap-1 py-5 sm:grid-cols-[10rem_1fr] sm:gap-6">
              <dt className="font-serif text-lg">{i.name}</dt>
              <dd className="text-muted-foreground">{i.benefit}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
