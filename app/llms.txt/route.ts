import { BLOG_POSTS } from '@/lib/content'
import { PRICES, DURATIONS, SCREENS, formatEuro, screensLabel } from '@/lib/plans'
import { SITE, absoluteUrl } from '@/lib/site'

const PAGES: { path: string; label: string; description: string }[] = [
  {
    path: '/',
    label: 'Accueil',
    description: 'présentation du service, fonctionnalités, formules et FAQ.',
  },
  {
    path: '/tarifs',
    label: 'Tarifs',
    description: 'comparatif complet des formules et écrans simultanés.',
  },
  {
    path: '/telecharger',
    label: 'Télécharger',
    description:
      'fichiers APK Iron TV Pro et Iron TV Max pour Android TV, mobile, tablette, box Android et Fire TV Stick.',
  },
  {
    path: '/guide',
    label: 'Guide',
    description:
      'installation de l’APK sur Android TV, mobile, tablette ou Fire TV Stick, choix Pro ou Max, première connexion et dépannage.',
  },
  {
    path: '/blog',
    label: 'Blog',
    description:
      'conseils sur le prix d’un abonnement IPTV, les chaînes et contenus à choisir, la connexion pour la 4K, l’installation sur Android TV et Fire TV Stick, le replay multi-écrans et le comparatif IPTV, câble, satellite et streaming.',
  },
  { path: '/contact', label: 'Contact', description: 'support WhatsApp 24h/24.' },
  {
    path: '/espace-client',
    label: 'Espace client',
    description: 'retrouver ses accès, gérer son abonnement et joindre le support.',
  },
]

const LEGAL_PAGES: { path: string; label: string }[] = [
  { path: '/legal/mentions-legales', label: 'Mentions légales' },
  { path: '/legal/cgv', label: 'Conditions Générales de Vente' },
  { path: '/legal/confidentialite', label: 'Politique de confidentialité' },
  { path: '/legal/cookies', label: 'Politique de cookies' },
  { path: '/legal/dmca', label: 'DMCA' },
]

export const dynamic = 'force-static'

export function GET() {
  const prices = DURATIONS.flatMap((duration) => SCREENS.map((screens) => PRICES[duration][screens]))

  const lines: string[] = [
    '# Iron TV Pro',
    '',
    `> ${SITE.name} est un service d’abonnement IPTV français : 15 000+ chaînes en direct, 80 000+ films et séries en VOD, qualité 4K/FHD/HD, de 1 à 4 écrans simultanés, activation en quelques minutes et support humain ${SITE.supportHours} sur WhatsApp (${SITE.phoneDisplay}).`,
    '',
    'Le site présente les formules Iron TV Pro et Iron TV Max, l’application Android (APK) et un guide d’installation complet. Les commandes sont finalisées avec l’équipe support sur WhatsApp, sans paiement en ligne sur le site.',
    '',
    '## Formules et tarifs',
    '',
    '- Durées : 3, 6, 12 ou 24 mois, sans reconduction automatique.',
    '- Écrans simultanés : 1 à 4 selon la formule.',
    `- Prix totaux de ${formatEuro(Math.min(...prices))} (3 mois, 1 écran) à ${formatEuro(Math.max(...prices))} (24 mois, 4 écrans), en euros.`,
    '- Application Iron TV Pro et Iron TV Max : lecteurs Android (APK), l’abonnement est fourni séparément.',
    '',
    '### Grille tarifaire complète',
    '',
    'Prix totaux en euros pour toute la durée choisie, sans reconduction automatique.',
    '',
    `| Durée | ${SCREENS.map((screens) => screensLabel(screens)).join(' | ')} |`,
    `| --- | ${SCREENS.map(() => '---').join(' | ')} |`,
    ...DURATIONS.map(
      (duration) => `| ${duration} mois | ${SCREENS.map((screens) => formatEuro(PRICES[duration][screens])).join(' | ')} |`,
    ),
    '',
    '## Pages principales',
    '',
    ...PAGES.map((page) => `- [${page.label}](${absoluteUrl(page.path)}): ${page.description}`),
    '',
    '## Articles du blog',
    '',
    ...BLOG_POSTS.map((post) => `- [${post.title}](${absoluteUrl(`/blog/${post.slug}`)}): ${post.excerpt}`),
    `- [Flux RSS du blog](${absoluteUrl('/blog/rss.xml')})`,
    '',
    '## Informations légales',
    '',
    ...LEGAL_PAGES.map((page) => `- [${page.label}](${absoluteUrl(page.path)})`),
    '',
    '## Compatibilité',
    '',
    'Android TV, Google TV, smartphones et tablettes Android, box Android, Amazon Fire TV / Fire TV Stick (hors Vega OS). Pour iOS, Samsung Tizen, LG webOS et ordinateur, contacter le support.',
    '',
  ]
  const body = lines.join('\n')

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  })
}
