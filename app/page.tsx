import { BagProvider } from '@/components/bag-provider'
import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { ValueStrip } from '@/components/value-strip'
import { Categories } from '@/components/categories'
import { ProductGrid } from '@/components/product-grid'
import { Editorial } from '@/components/editorial'
import { Testimonials } from '@/components/testimonials'
import { Newsletter } from '@/components/newsletter'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <BagProvider>
      <SiteHeader />
      <main>
        <Hero />
        <ValueStrip />
        <Categories />
        <ProductGrid />
        <Editorial />
        <Testimonials />
        <Newsletter />
      </main>
      <SiteFooter />
    </BagProvider>
  )
}
