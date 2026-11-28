import { Leaf, FlaskConical, Recycle, Rabbit } from 'lucide-react'

const values = [
  { icon: Leaf, label: 'Plant-powered actives' },
  { icon: FlaskConical, label: 'Dermatologist tested' },
  { icon: Rabbit, label: 'Cruelty-free & vegan' },
  { icon: Recycle, label: 'Refillable packaging' },
]

export function ValueStrip() {
  return (
    <section aria-label="Our promises" className="border-y border-border bg-secondary/50">
      <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-8 md:grid-cols-4">
        {values.map(({ icon: Icon, label }) => (
          <li key={label} className="flex items-center gap-3 text-sm">
            <Icon className="size-5 shrink-0 text-primary" aria-hidden="true" />
            {label}
          </li>
        ))}
      </ul>
    </section>
  )
}
