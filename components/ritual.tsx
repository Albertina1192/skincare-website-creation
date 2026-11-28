const steps = [
  {
    step: '01',
    title: 'Cleanse',
    body: 'Massage Oat Milk Cleanser onto damp skin for 60 seconds, then rinse with lukewarm water.',
  },
  {
    step: '02',
    title: 'Treat',
    body: 'Press 3–4 drops of Rosehip Renewal Serum into skin while it’s still slightly damp.',
  },
  {
    step: '03',
    title: 'Seal',
    body: 'Finish with Aloe Barrier Cream, and a drop of Squalane Oil on dry areas at night.',
  },
]

export function Ritual() {
  return (
    <section id="ritual" className="scroll-mt-16 bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] opacity-70">The daily ritual</p>
          <h2 className="mt-3 text-balance font-serif text-4xl tracking-tight md:text-5xl">
            Three steps. Five minutes. Visibly healthier skin.
          </h2>
        </div>
        <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {steps.map((s) => (
            <li key={s.step} className="flex flex-col gap-4 border-t border-primary-foreground/25 pt-6">
              <span className="font-serif text-5xl opacity-60">{s.step}</span>
              <h3 className="font-serif text-2xl">{s.title}</h3>
              <p className="leading-relaxed opacity-80">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
