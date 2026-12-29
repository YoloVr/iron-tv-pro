import type { Metadata } from 'next'
import { JsonLd } from '@/components/json-ld'
import { AppCards } from '@/components/telecharger/app-cards'
import { Compatibility, DownloadFaq, HelpBand, InstallationSteps } from '@/components/telecharger/sections'
import { TelechargerHero } from '@/components/telecharger/telecharger-hero'
import {
  breadcrumbSchema,
  graph,
  softwareApplicationSchema,
  telechargerFaqSchema,
  telechargerHowToSchema,
  webPageSchema,
} from '@/lib/schema'
import { buildMetadata } from '@/lib/seo'

const TITLE = 'Télécharger Iron TV Pro APK & Iron TV Max APK'
const DESCRIPTION =
  'Téléchargez l’application Iron TV Pro ou Iron TV Max pour Android : TV Android, mobile, tablette, box Android et Fire TV Stick. Installation guidée en 3 étapes.'

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: '/telecharger',
  keywords: [
    'Iron TV Pro APK',
    'Iron TV Max APK',
    'télécharger Iron TV',
    'APK IPTV Android TV',
    'application IPTV Fire TV Stick',
    'installer APK Android',
  ],
})

export default function TelechargerPage() {
  return (
    <>
      <JsonLd
        data={graph([
          webPageSchema({ path: '/telecharger', name: TITLE, description: DESCRIPTION, breadcrumb: '/telecharger' }),
          breadcrumbSchema([
            { name: 'Accueil', path: '/' },
            { name: 'Télécharger', path: '/telecharger' },
          ]),
          softwareApplicationSchema(),
          telechargerHowToSchema(),
          telechargerFaqSchema(),
        ])}
      />
      <TelechargerHero />
      <AppCards />
      <Compatibility />
      <InstallationSteps />
      <DownloadFaq />
      <HelpBand />
    </>
  )
}
