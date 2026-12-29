import type { Metadata } from 'next'
import { GuideBody } from '@/components/guide/guide-body'
import { GuideHero } from '@/components/guide/guide-hero'
import { JsonLd } from '@/components/json-ld'
import { breadcrumbSchema, graph, guideFaqSchema, guideHowToSchema, webPageSchema } from '@/lib/schema'
import { buildMetadata } from '@/lib/seo'

const TITLE = 'Guide d’installation Iron TV Pro & Iron TV Max'
const DESCRIPTION =
  'Guide d’installation Iron TV : installer l’APK Pro ou Max sur Android TV, mobile, tablette ou Fire TV Stick, se connecter et résoudre les problèmes courants.'

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: '/guide',
  keywords: [
    'guide Iron TV',
    'installer Iron TV',
    'installer Iron TV Pro',
    'Iron TV APK',
    'installation APK Android TV',
    'installer IPTV Fire TV Stick',
    'configurer IPTV box Android',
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
