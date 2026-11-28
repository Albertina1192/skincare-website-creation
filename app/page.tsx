import { BagProvider } from '@/components/bag-provider'
import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { ValueStrip } from '@/components/value-strip'
import { ProductGrid } from '@/components/product-grid'
import { Ritual } from '@/components/ritual'
import { Ingredients } from '@/components/ingredients'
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
        <ProductGrid />
        <Ritual />
        <Ingredients />
        <Testimonials />
        <Newsletter />
      </main>
      <SiteFooter />
    </BagProvider>
  )
}
