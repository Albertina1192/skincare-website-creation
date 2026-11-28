import { Star } from 'lucide-react'

const reviews = [
  {
    quote: 'My skin has never been this calm. The serum faded my dark spots in about six weeks.',
    name: 'Amara J.',
    detail: 'Combination skin',
  },
  {
    quote: 'Finally a cleanser that doesn’t leave me tight. The whole ritual takes me five minutes.',
    name: 'Lena M.',
    detail: 'Sensitive skin',
  },
  {
    quote: 'The barrier cream got me through winter with zero flaking. I’ve already bought a refill.',
    name: 'Daniel R.',
    detail: 'Dry skin',
  },
]

export function Testimonials() {
  return (
    <section id="reviews" className="scroll-mt-16 bg-secondary/50">
      <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <h2 className="text-center font-serif text-4xl tracking-tight md:text-5xl">Loved by real skin</h2>
        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {reviews.map((r) => (
            <li key={r.name}>
              <figure className="flex h-full flex-col gap-6 rounded-3xl bg-background p-8">
                <div className="flex gap-1 text-accent" role="img" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} className="size-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <blockquote className="flex-1 font-serif text-xl leading-snug">{`“${r.quote}”`}</blockquote>
                <figcaption className="text-sm">
                  <span className="font-medium">{r.name}</span>
                  <span className="text-muted-foreground"> · {r.detail}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
