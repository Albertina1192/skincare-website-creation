import { Star } from 'lucide-react'

const reviews = [
  {
    quote: 'The Elena dress is the most complimented thing I own. The linen softens beautifully with every wash.',
    name: 'Amara J.',
    item: 'Elena Linen Wrap Dress',
  },
  {
    quote: 'Finally trousers that fit my waist and hips without tailoring. The fit notes were spot on.',
    name: 'Sofia R.',
    item: 'Colette Wide-Leg Trouser',
  },
  {
    quote: 'Beautifully made, arrived wrapped in tissue, and the cardigan is warm without any itch. Worth every penny.',
    name: 'Hannah L.',
    item: 'Ines Ribbed Cardigan',
  },
]

export function Testimonials() {
  return (
    <section id="reviews" className="bg-primary py-20 text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 flex flex-col gap-2 text-center">
          <p className="text-xs tracking-[0.3em] text-primary-foreground/60 uppercase">4.9 average from 3,200+ reviews</p>
          <h2 className="font-serif text-4xl md:text-5xl">Worn & loved</h2>
        </div>
        <ul className="grid gap-6 md:grid-cols-3">
          {reviews.map((r) => (
            <li key={r.name}>
              <figure className="flex h-full flex-col gap-5 border border-primary-foreground/15 p-8">
                <div className="flex gap-1" role="img" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <blockquote className="flex-1 font-serif text-xl leading-relaxed text-pretty">
                  &ldquo;{r.quote}&rdquo;
                </blockquote>
                <figcaption className="text-sm">
                  <span className="font-medium">{r.name}</span>
                  <span className="block text-xs text-primary-foreground/60">Bought: {r.item}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
