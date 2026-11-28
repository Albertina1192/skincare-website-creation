'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Check, Heart, Plus } from 'lucide-react'
import { useBag } from '@/components/bag-provider'
import { cn } from '@/lib/utils'

type Product = {
  id: string
  name: string
  category: 'Dresses' | 'Tops' | 'Knitwear' | 'Bottoms' | 'Outerwear' | 'Accessories'
  price: number
  colors: string[]
  image: string
  alt: string
  tag?: string
}

const products: Product[] = [
  { id: 'wrap-dress', name: 'Elena Linen Wrap Dress', category: 'Dresses', price: 189, colors: ['#a5502f', '#e9e0d2'], image: '/images/p-wrap-dress.png', alt: 'Terracotta linen wrap midi dress', tag: 'New' },
  { id: 'silk-blouse', name: 'Margaux Silk Blouse', category: 'Tops', price: 145, colors: ['#f1ebe0', '#1f1a17'], image: '/images/p-silk-blouse.png', alt: 'Ivory silk button-up blouse' },
  { id: 'cardigan', name: 'Ines Ribbed Cardigan', category: 'Knitwear', price: 168, colors: ['#4a3226', '#c9b49a'], image: '/images/p-cardigan.png', alt: 'Chocolate brown chunky ribbed cardigan', tag: 'Bestseller' },
  { id: 'trousers', name: 'Colette Wide-Leg Trouser', category: 'Bottoms', price: 132, colors: ['#ece3d3', '#2b2622'], image: '/images/p-trousers.png', alt: 'Cream high-waisted wide-leg trousers' },
  { id: 'trench', name: 'Simone Belted Trench', category: 'Outerwear', price: 295, colors: ['#c8b08c'], image: '/images/p-trench.png', alt: 'Classic beige belted trench coat', tag: 'New' },
  { id: 'bag', name: 'Lou Leather Shoulder Bag', category: 'Accessories', price: 210, colors: ['#8a4b26', '#1f1a17'], image: '/images/p-bag.png', alt: 'Cognac leather shoulder bag with gold hardware' },
]

const filters = ['All', 'Dresses', 'Tops', 'Knitwear', 'Bottoms', 'Outerwear', 'Accessories'] as const

export function ProductGrid() {
  const [active, setActive] = useState<(typeof filters)[number]>('All')
  const [liked, setLiked] = useState<Set<string>>(new Set())
  const { add, addedIds } = useBag()

  const visible = active === 'All' ? products : products.filter((p) => p.category === active)

  const toggleLike = (id: string) =>
    setLiked((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })

  return (
    <section id="new" className="border-t border-border bg-card/50 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-2">
            <p className="text-xs tracking-[0.3em] text-accent uppercase">Just arrived</p>
            <h2 className="font-serif text-4xl md:text-5xl">New in this season</h2>
          </div>
          <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={active === f}
                onClick={() => setActive(f)}
                className={cn(
                  'border px-4 py-2 text-xs tracking-[0.12em] uppercase transition-colors',
                  active === f
                    ? 'border-foreground bg-foreground text-background'
                    : 'border-border text-muted-foreground hover:border-foreground hover:text-foreground',
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6">
          {visible.map((p) => {
            const inBag = addedIds.has(p.id)
            const isLiked = liked.has(p.id)
            return (
              <li key={p.id} className="group flex flex-col">
                <div className="relative aspect-[3/4] overflow-hidden bg-background">
                  <Image
                    src={p.image}
                    alt={p.alt}
                    fill
                    sizes="(min-width: 768px) 33vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {p.tag && (
                    <span className="absolute top-3 left-3 bg-background px-2.5 py-1 text-[10px] tracking-[0.15em] uppercase">
                      {p.tag}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => toggleLike(p.id)}
                    aria-pressed={isLiked}
                    aria-label={isLiked ? `Remove ${p.name} from wishlist` : `Add ${p.name} to wishlist`}
                    className="absolute top-3 right-3 flex size-9 items-center justify-center rounded-full bg-background/90 transition-colors hover:bg-background"
                  >
                    <Heart className={cn('size-4', isLiked && 'fill-accent text-accent')} />
                  </button>
                  <button
                    type="button"
                    onClick={() => !inBag && add(p.id)}
                    disabled={inBag}
                    className="absolute inset-x-3 bottom-3 flex items-center justify-center gap-2 bg-primary py-3 text-xs tracking-[0.15em] text-primary-foreground uppercase transition-all md:translate-y-2 md:opacity-0 md:group-focus-within:translate-y-0 md:group-focus-within:opacity-100 md:group-hover:translate-y-0 md:group-hover:opacity-100 disabled:opacity-100"
                  >
                    {inBag ? (
                      <>
                        <Check className="size-4" /> Added to bag
                      </>
                    ) : (
                      <>
                        <Plus className="size-4" /> Add to bag
                      </>
                    )}
                  </button>
                </div>
                <div className="mt-4 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-medium">{p.name}</h3>
                    <p className="mt-1 text-xs text-muted-foreground">{p.category}</p>
                  </div>
                  <p className="text-sm">${p.price}</p>
                </div>
                <div className="mt-2 flex gap-1.5" aria-label={`${p.colors.length} colors available`}>
                  {p.colors.map((c) => (
                    <span key={c} className="size-3 rounded-full border border-border" style={{ backgroundColor: c }} />
                  ))}
                </div>
              </li>
            )
          })}
        </ul>
        {visible.length === 0 && (
          <p className="py-16 text-center text-muted-foreground">New pieces in this category are arriving soon.</p>
        )}
      </div>
    </section>
  )
}
