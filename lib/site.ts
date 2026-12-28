function toOrigin(value: string) {
  return `https://${value.trim().replace(/^https?:\/\//, '').replace(/\/$/, '')}`
}

function resolveSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim() || process.env.SITE_URL?.trim()
  if (explicit) return toOrigin(explicit)

  const production = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim()
  if (production) return toOrigin(production)

  const deployment = process.env.VERCEL_URL?.trim()
  if (deployment) return toOrigin(deployment)

  return 'http://localhost:3000'
}

export const SITE_URL = resolveSiteUrl()

export const SITE = {
  name: 'Iron TV Pro',
  alternateName: 'IRON TV PRO®',
  locale: 'fr_FR',
  language: 'fr-FR',
  country: 'FR',
  themeColor: '#0d2552',
  backgroundColor: '#ffffff',
  title: 'Abonnement IRON TV PRO® | Site Officiel France - Promo -50%',
  shortTitle: 'Abonnement Iron TV Pro & Iron TV Max',
  description:
    'Abonnement Iron TV Pro et Iron TV Max : 15 000+ chaînes en direct, 80 000+ films et séries, 4K UHD sur tous vos écrans. Activation en 5 minutes, support 24h/24.',
  shortDescription:
    '15 000+ chaînes en direct, 80 000+ films et séries, 4K UHD sur tous vos écrans. Activation en 5 minutes, support 24h/24.',
  keywords: [
    'abonnement Iron TV',
    'Iron TV Pro',
    'Iron TV Max',
    'Iron TV Pro APK',
    'abonnement IPTV France',
    'IPTV 4K',
    'IPTV Android TV',
    'chaînes en direct',
    'films et séries VOD',
    'Fire TV Stick IPTV',
  ],
  phone: '+33644656011',
  phoneDisplay: '+33 6 44 65 60 11',
  supportHours: '24h/24, 7j/7',
  logoPath: '/apple-icon.png',
} as const

export function absoluteUrl(path = '/') {
  if (/^https?:\/\//.test(path)) return path
  const normalized = path.startsWith('/') ? path : `/${path}`
  return normalized === '/' ? SITE_URL : `${SITE_URL}${normalized}`
}

export function ogImageUrl(title: string, subtitle?: string) {
  const params = new URLSearchParams({ title })
  if (subtitle) params.set('subtitle', subtitle)
  return `/og?${params.toString()}`
}
