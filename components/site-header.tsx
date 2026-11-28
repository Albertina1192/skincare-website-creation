'use client'

import { useState } from 'react'
import { Menu, Search, ShoppingBag, X } from 'lucide-react'
import { useBag } from '@/components/bag-provider'

const links = [
  { href: '#new', label: 'New In' },
  { href: '#categories', label: 'Collections' },
  { href: '#lookbook', label: 'Lookbook' },
  { href: '#reviews', label: 'Reviews' },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const { count } = useBag()

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur">
      <p className="bg-primary px-4 py-2 text-center text-xs tracking-[0.2em] text-primary-foreground uppercase">
        Complimentary shipping on orders over $150
      </p>
      <div className="mx-auto grid h-16 max-w-7xl grid-cols-3 items-center px-6">
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-7 text-xs tracking-[0.15em] uppercase">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-muted-foreground transition-colors hover:text-foreground">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="justify-self-start md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>

        <a href="#" className="justify-self-center font-serif text-2xl tracking-[0.12em] uppercase md:text-3xl">
          Odette
        </a>

        <div className="flex items-center gap-5 justify-self-end">
          <button type="button" aria-label="Search" className="hidden text-foreground/80 hover:text-foreground sm:block">
            <Search className="size-5" />
          </button>
          <a href="#new" className="relative text-foreground/80 hover:text-foreground" aria-label={`Shopping bag, ${count} items`}>
            <ShoppingBag className="size-5" />
            {count > 0 && (
              <span className="absolute -top-2 -right-2 flex size-4 items-center justify-center rounded-full bg-accent text-[10px] text-accent-foreground">
                {count}
              </span>
            )}
          </a>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-border md:hidden">
          <ul className="flex flex-col px-6 py-4">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-sm tracking-[0.15em] uppercase"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
