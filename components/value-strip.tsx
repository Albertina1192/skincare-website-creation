import { Leaf, RotateCcw, Ruler, Truck } from 'lucide-react'

const values = [
  { icon: Leaf, title: 'Natural fabrics', text: 'Linen, silk, wool & cashmere' },
  { icon: Ruler, title: 'Sizes XS–3XL', text: 'Fit notes on every piece' },
  { icon: Truck, title: 'Free shipping', text: 'On orders over $150' },
  { icon: RotateCcw, title: '30-day returns', text: 'Easy, no questions asked' },
]

export function ValueStrip() {
  return (
    <section aria-label="Why shop with us" className="border-y border-border bg-card">
      <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-8 md:grid-cols-4">
        {values.map(({ icon: Icon, title, text }) => (
          <li key={title} className="flex items-center gap-3">
            <Icon className="size-5 shrink-0 text-accent" aria-hidden="true" />
            <div>
              <p className="text-sm font-medium">{title}</p>
              <p className="text-xs text-muted-foreground">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
