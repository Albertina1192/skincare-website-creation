'use client'

import Image from 'next/image'
import { Check, Plus } from 'lucide-react'
import { products } from '@/lib/products'
import { useBag } from '@/components/bag-provider'

export function ProductGrid() {
  const { addedIds, add } = useBag()

  return (
    <section id="shop" className="mx-auto max-w-7xl scroll-mt-20 px-6 py-20 md:py-28">
      <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">The essentials</p>
          <h2 className="mt-3 font-serif text-4xl tracking-tight md:text-5xl">Our bestsellers</h2>
        </div>
        <p className="max-w-sm text-muted-foreground">
          Four formulas that work beautifully alone — and even better together.
        </p>
      </div>

      <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => {
          const added = addedIds.has(product.id)
          return (
            <li key={product.id} className="group flex flex-col">
              <div className="relative aspect-square overflow-hidden rounded-3xl bg-card">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {product.badge && (
                  <span className="absolute left-4 top-4 rounded-full bg-background px-3 py-1 text-xs font-medium">
                    {product.badge}
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col gap-2 pt-5">
                <p className="text-xs uppercase tracking-widest text-muted-foreground">{product.category}</p>
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-serif text-xl">{product.name}</h3>
                  <p className="font-medium">${product.price}</p>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">{product.description}</p>
                <button
                  type="button"
                  onClick={() => add(product.id)}
                  className="mt-auto inline-flex h-11 items-center justify-center gap-2 rounded-full border border-foreground/80 text-sm font-medium transition-colors hover:bg-foreground hover:text-background"
                  aria-label={`Add ${product.name} to bag`}
                >
                  {added ? (
                    <>
                      <Check className="size-4" aria-hidden="true" /> Added — add another
                    </>
                  ) : (
                    <>
                      <Plus className="size-4" aria-hidden="true" /> Add to bag
                    </>
                  )}
                </button>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
