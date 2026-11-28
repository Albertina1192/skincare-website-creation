const columns = [
  { title: 'Shop', links: ['Cleansers', 'Serums', 'Moisturizers', 'Oils', 'Gift sets'] },
  { title: 'About', links: ['Our story', 'Ingredients', 'Sustainability', 'Journal'] },
  { title: 'Help', links: ['Shipping', 'Returns', 'FAQ', 'Contact'] },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-[2fr_1fr_1fr_1fr]">
        <div>
          <p className="font-serif text-2xl">Verdé</p>
          <p className="mt-3 max-w-xs text-sm text-muted-foreground">
            Botanical skincare, thoughtfully made for everyday calm.
          </p>
        </div>
        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className="text-sm font-medium">{col.title}</h2>
            <ul className="mt-4 flex flex-col gap-2 text-sm text-muted-foreground">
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
      <div className="mx-auto max-w-7xl border-t border-border px-6 py-6 text-xs text-muted-foreground">
        © 2026 Verdé Skincare. All rights reserved.
      </div>
    </footer>
  )
}
