import type { Metadata } from 'next'
import { CtaBand } from '@/components/cta-band'
import { About } from '@/components/home/about'
import { Apps } from '@/components/home/apps'
import { Comparison } from '@/components/home/comparison'
import { Hero } from '@/components/home/hero'
import { HomeFaq } from '@/components/home/home-faq'
import { Included } from '@/components/home/included'
import { MultiScreen } from '@/components/home/multi-screen'
import { Pricing } from '@/components/home/pricing'
import { Stats } from '@/components/home/stats'
import { Steps } from '@/components/home/steps'
import { Testimonials } from '@/components/home/testimonials'
import { JsonLd } from '@/components/json-ld'
import { graph, homeFaqSchema, webPageSchema } from '@/lib/schema'
import { buildMetadata } from '@/lib/seo'
import { SITE } from '@/lib/site'

export const metadata: Metadata = buildMetadata({
  title: SITE.title,
  description: SITE.shortDescription,
  path: '/',
})

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={graph([
          webPageSchema({
            path: '/',
            name: SITE.shortTitle,
            description: SITE.shortDescription,
          }),
          homeFaqSchema(),
        ])}
      />
      <Hero />
      <Stats />
      <Comparison />
      <Included />
      <Pricing />
      <MultiScreen />
      <Steps />
      <Testimonials />
      <About />
      <Apps />
      <HomeFaq />
      <CtaBand />
    </>
  )
}
