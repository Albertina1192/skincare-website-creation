import Image from 'next/image'

const categories = [
  { name: 'Dresses', count: 42, image: '/images/cat-dresses.png', alt: 'Model in a sage green satin slip dress' },
  { name: 'Knitwear', count: 28, image: '/images/cat-knitwear.png', alt: 'Model in an oatmeal cashmere sweater' },
  { name: 'Outerwear', count: 19, image: '/images/cat-outerwear.png', alt: 'Model in a long camel wool coat' },
  { name: 'Accessories', count: 35, image: '/images/cat-accessories.png', alt: 'Tan leather handbag, gold earrings and silk scarf' },
]

export function Categories() {
  return (
    <section id="categories" className="mx-auto max-w-7xl px-6 py-20">
      <div className="mb-10 flex flex-col gap-2 text-center">
        <p className="text-xs tracking-[0.3em] text-accent uppercase">Collections</p>
        <h2 className="font-serif text-4xl md:text-5xl">Shop by category</h2>
      </div>
      <ul className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
        {categories.map((c) => (
          <li key={c.name}>
            <a href="#new" className="group block">
              <div className="relative aspect-[3/4] overflow-hidden bg-card">
                <Image
                  src={c.image}
                  alt={c.alt}
                  fill
                  sizes="(min-width: 768px) 25vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="mt-4 flex items-baseline justify-between">
                <h3 className="font-serif text-2xl">{c.name}</h3>
                <span className="text-xs text-muted-foreground">{c.count} styles</span>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
