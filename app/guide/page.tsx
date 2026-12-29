import type { Metadata } from 'next'
import { GuideBody } from '@/components/guide/guide-body'
import { GuideHero } from '@/components/guide/guide-hero'
import { JsonLd } from '@/components/json-ld'
import { breadcrumbSchema, graph, guideFaqSchema, guideHowToSchema, webPageSchema } from '@/lib/schema'
import { buildMetadata } from '@/lib/seo'

const TITLE = 'Guide d’installation Iron TV Pro & Iron TV Max'
const DESCRIPTION =
  'Le guide Iron TV : préparer votre appareil, choisir entre Iron TV Pro et Iron TV Max, installer l’APK, vous connecter et résoudre les problèmes courants.'

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: '/guide',
  keywords: [
    'guide Iron TV',
    'installer Iron TV Pro',
    'installation APK Android TV',
    'configurer IPTV Fire TV Stick',
    'première connexion Iron TV',
    'dépannage IPTV',
  ],
})

export default function GuidePage() {
  return (
    <>
      <JsonLd
        data={graph([
          webPageSchema({ path: '/guide', name: TITLE, description: DESCRIPTION, breadcrumb: '/guide' }),
          breadcrumbSchema([
            { name: 'Accueil', path: '/' },
            { name: 'Guide', path: '/guide' },
          ]),
          guideHowToSchema(),
          guideFaqSchema(),
        ])}
      />
      <GuideHero />
      <GuideBody />
    </>
  )
}
