import type { Metadata } from 'next'
import { JsonLd } from '@/components/json-ld'
import { TarifsChoosing } from '@/components/tarifs/choosing'
import { TarifsOverview } from '@/components/tarifs/overview'
import { PlanGrid } from '@/components/tarifs/plan-grid'
import { TarifsHero } from '@/components/tarifs/tarifs-hero'
import { breadcrumbSchema, graph, offersCatalogSchema, tarifsFaqSchema, webPageSchema } from '@/lib/schema'
import { buildMetadata } from '@/lib/seo'

const TITLE = 'Tarifs Iron TV Pro & Iron TV Max : 3 à 24 mois'
const DESCRIPTION =
  'Comparez les formules Iron TV : 3, 6, 12 ou 24 mois, pour 1 à 4 écrans simultanés. Prix totaux transparents et activation immédiate.'

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: '/tarifs',
  keywords: [
    'tarif Iron TV',
    'prix Iron TV Pro',
    'prix Iron TV Max',
    'abonnement IPTV 12 mois',
    'abonnement IPTV 24 mois',
    'Iron TV 4 écrans',
  ],
})

export default function TarifsPage() {
  return (
    <>
      <JsonLd
        data={graph([
          webPageSchema({ path: '/tarifs', name: TITLE, description: DESCRIPTION, breadcrumb: '/tarifs' }),
          breadcrumbSchema([
            { name: 'Accueil', path: '/' },
            { name: 'Tarifs', path: '/tarifs' },
          ]),
          offersCatalogSchema(),
          tarifsFaqSchema(),
        ])}
      />
      <TarifsHero />
      <PlanGrid />
      <TarifsOverview />
      <TarifsChoosing />
    </>
  )
}
