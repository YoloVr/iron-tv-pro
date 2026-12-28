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

export default function HomePage() {
  return (
    <>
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
