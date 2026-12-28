import {
  APK_URLS,
  BLOG_POSTS,
  DOWNLOAD_STEPS,
  GUIDE_FAQ,
  GUIDE_INSTALL,
  GUIDE_TROUBLESHOOT,
  HOME_FAQ,
  TARIFS_FAQ,
  TELECHARGER_FAQ,
  type FaqItem,
} from '@/lib/content'
import { DURATIONS, PRICES, SCREENS, screensLabel } from '@/lib/plans'
import { SITE, SITE_URL, absoluteUrl } from '@/lib/site'

type JsonLdNode = Record<string, unknown>

export const ORGANIZATION_ID = `${SITE_URL}/#organization`
export const WEBSITE_ID = `${SITE_URL}/#website`

export function graph(nodes: JsonLdNode[]) {
  return { '@context': 'https://schema.org', '@graph': nodes }
}

export function organizationSchema(): JsonLdNode {
  return {
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: SITE.name,
    alternateName: SITE.alternateName,
    url: SITE_URL,
    description: SITE.shortDescription,
    logo: {
      '@type': 'ImageObject',
      url: absoluteUrl(SITE.logoPath),
      width: 180,
      height: 180,
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'service client',
        telephone: SITE.phone,
        availableLanguage: ['fr'],
        areaServed: SITE.country,
        hoursAvailable: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
          opens: '00:00',
          closes: '23:59',
        },
      },
    ],
  }
}

export function websiteSchema(): JsonLdNode {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: SITE_URL,
    name: SITE.name,
    description: SITE.shortDescription,
    inLanguage: SITE.language,
    publisher: { '@id': ORGANIZATION_ID },
  }
}

export function webPageSchema({
  path,
  name,
  description,
  type = 'WebPage',
}: {
  path: string
  name: string
  description: string
  type?: 'WebPage' | 'ContactPage' | 'CollectionPage'
}): JsonLdNode {
  const url = absoluteUrl(path)
  return {
    '@type': type,
    '@id': `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: SITE.language,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORGANIZATION_ID },
    publisher: { '@id': ORGANIZATION_ID },
  }
}

export function faqPageSchema(items: FaqItem[], path: string): JsonLdNode {
  return {
    '@type': 'FAQPage',
    '@id': `${absoluteUrl(path)}#faq`,
    inLanguage: SITE.language,
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }
}

export function offersCatalogSchema(): JsonLdNode {
  const prices = DURATIONS.flatMap((duration) => SCREENS.map((screens) => PRICES[duration][screens]))
  const offers = DURATIONS.flatMap((duration) =>
    SCREENS.map((screens) => ({
      '@type': 'Offer',
      name: `Abonnement Iron TV ${duration} mois — ${screensLabel(screens)}`,
      price: PRICES[duration][screens].toFixed(2),
      priceCurrency: 'EUR',
      availability: 'https://schema.org/InStock',
      url: absoluteUrl('/tarifs'),
      category: 'Abonnement IPTV',
    })),
  )

  return {
    '@type': 'Product',
    '@id': `${absoluteUrl('/tarifs')}#product`,
    name: 'Abonnement Iron TV Pro & Iron TV Max',
    description:
      'Abonnement IPTV sans engagement : 15 000+ chaînes en direct, 80 000+ films et séries en VOD, qualité 4K/FHD/HD, de 1 à 4 écrans simultanés et activation immédiate.',
    category: 'Abonnement IPTV',
    brand: { '@type': 'Brand', name: SITE.name },
    image: absoluteUrl('/images/hero-devices.webp'),
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'EUR',
      lowPrice: Math.min(...prices).toFixed(2),
      highPrice: Math.max(...prices).toFixed(2),
      offerCount: offers.length,
      offers,
    },
  }
}

export function softwareApplicationSchema(): JsonLdNode {
  const url = absoluteUrl('/telecharger')
  return {
    '@type': 'SoftwareApplication',
    '@id': `${url}#application`,
    name: 'Iron TV Pro',
    alternateName: 'Iron TV Pro APK',
    applicationCategory: 'MultimediaApplication',
    applicationSubCategory: 'Lecteur IPTV',
    operatingSystem: 'Android, Android TV, Google TV, Amazon Fire TV',
    description:
      'Application Android (APK) pour regarder les chaînes en direct, les films et les séries de votre abonnement Iron TV Pro ou Iron TV Max.',
    url,
    downloadUrl: [APK_URLS.pro, APK_URLS.max],
    publisher: { '@id': ORGANIZATION_ID },
    inLanguage: SITE.language,
  }
}

function howToSchema({
  name,
  description,
  steps,
  path,
}: {
  name: string
  description: string
  steps: { title: string; text: string }[]
  path: string
}): JsonLdNode {
  return {
    '@type': 'HowTo',
    '@id': `${absoluteUrl(path)}#howto`,
    name,
    description,
    inLanguage: SITE.language,
    totalTime: 'PT5M',
    step: steps.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: step.title,
      text: step.text,
    })),
  }
}

export function telechargerHowToSchema(): JsonLdNode {
  return howToSchema({
    name: 'Télécharger et installer l’application Iron TV sur Android',
    description:
      'Téléchargez le fichier APK Iron TV Pro ou Iron TV Max, ouvrez-le sur votre appareil Android puis connectez-vous avec les accès reçus sur WhatsApp.',
    steps: DOWNLOAD_STEPS,
    path: '/telecharger',
  })
}

export function guideHowToSchema(): JsonLdNode {
  const android = GUIDE_INSTALL[0]
  return howToSchema({
    name: 'Installer Iron TV Pro ou Iron TV Max sur un appareil Android',
    description: android.subtitle,
    steps: android.steps,
    path: '/guide',
  })
}

const FRENCH_MONTHS: Record<string, string> = {
  janvier: '01',
  février: '02',
  fevrier: '02',
  mars: '03',
  avril: '04',
  mai: '05',
  juin: '06',
  juillet: '07',
  août: '08',
  aout: '08',
  septembre: '09',
  octobre: '10',
  novembre: '11',
  décembre: '12',
  decembre: '12',
}

function frenchDateToIso(date: string) {
  const match = date.trim().match(/^(\d{1,2})\s+([\p{L}]+)\s+(\d{4})$/u)
  if (!match) return undefined
  const month = FRENCH_MONTHS[match[2].toLowerCase()]
  if (!month) return undefined
  return `${match[3]}-${month}-${match[1].padStart(2, '0')}`
}

export function blogSchema(): JsonLdNode {
  const url = absoluteUrl('/blog')

  return {
    '@type': 'Blog',
    '@id': `${url}#blog`,
    url,
    name: 'Blog Iron TV Pro',
    description:
      'Conseils, guides d’installation et astuces pour profiter de votre abonnement Iron TV Pro ou Iron TV Max.',
    inLanguage: SITE.language,
    publisher: { '@id': ORGANIZATION_ID },
    blogPost: BLOG_POSTS.map((post) => {
      const postUrl = `${url}#${post.slug}`
      const published = frenchDateToIso(post.date)
      return {
        '@type': 'BlogPosting',
        '@id': postUrl,
        url: postUrl,
        headline: post.title,
        description: post.excerpt,
        articleSection: post.category,
        ...(published ? { datePublished: published, dateModified: published } : {}),
        inLanguage: SITE.language,
        author: { '@id': ORGANIZATION_ID },
        publisher: { '@id': ORGANIZATION_ID },
        isPartOf: { '@id': `${url}#blog` },
      }
    }),
  }
}

export const homeFaqSchema = () => faqPageSchema(HOME_FAQ, '/')
export const tarifsFaqSchema = () => faqPageSchema(TARIFS_FAQ, '/tarifs')
export const telechargerFaqSchema = () => faqPageSchema(TELECHARGER_FAQ, '/telecharger')
export const guideFaqSchema = () => faqPageSchema([...GUIDE_TROUBLESHOOT, ...GUIDE_FAQ], '/guide')
