import type { Metadata } from 'next'
import { TarifsChoosing } from '@/components/tarifs/choosing'
import { TarifsOverview } from '@/components/tarifs/overview'
import { PlanGrid } from '@/components/tarifs/plan-grid'
import { TarifsHero } from '@/components/tarifs/tarifs-hero'

export const metadata: Metadata = {
  title: 'Tarifs',
  description:
    'Comparez les formules Iron TV : 3, 6, 12 ou 24 mois, pour 1 à 4 écrans simultanés. Prix totaux transparents et activation immédiate.',
}

export default function TarifsPage() {
  return (
    <>
      <TarifsHero />
      <PlanGrid />
      <TarifsOverview />
      <TarifsChoosing />
    </>
  )
}
