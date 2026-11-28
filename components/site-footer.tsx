const columns = [
  { title: 'Shop', links: ['New In', 'Dresses', 'Knitwear', 'Outerwear', 'Accessories'] },
  { title: 'Help', links: ['Shipping', 'Returns', 'Size Guide', 'Contact'] },
  { title: 'About', links: ['Our Story', 'Ateliers', 'Care & Repair', 'Journal'] },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-5">
        <div className="md:col-span-2">
          <p className="font-serif text-3xl tracking-[0.12em] uppercase">Odette</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Timeless womenswear in natural fabrics, made in small runs by the people who know them best.
          </p>
        </div>
        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className="text-xs tracking-[0.2em] uppercase">{col.title}</h2>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm text-muted-foreground">
              {col.links.map((l) => (
                <li key={l}>
                  <a href="#" className="hover:text-foreground">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-7xl px-6 py-6 text-xs text-muted-foreground">
          {'© 2026 Maison Odette. All rights reserved.'}
        </p>
      </div>
    </footer>
  )
}
