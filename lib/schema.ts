import {
  APK_URLS,
  BLOG_FAQ,
  BLOG_POSTS,
  CONTACT_FAQ,
  DOWNLOAD_STEPS,
  GUIDE_FAQ,
  GUIDE_INSTALL,
  GUIDE_TROUBLESHOOT,
  HOME_FAQ,
  TARIFS_FAQ,
  TELECHARGER_FAQ,
  type BlogPost,
  type FaqItem,
} from '@/lib/content'
import { DURATIONS, PRICES, SCREENS, screensLabel } from '@/lib/plans'
import { SITE, SITE_URL, absoluteUrl, ogImageUrl } from '@/lib/site'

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
  breadcrumb,
}: {
  path: string
  name: string
  description: string
  type?: 'WebPage' | 'ContactPage' | 'CollectionPage'
  breadcrumb?: string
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
    ...(breadcrumb ? { breadcrumb: { '@id': `${absoluteUrl(breadcrumb)}#breadcrumb` } } : {}),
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
    screenshot: absoluteUrl('/images/hero-devices.webp'),
    featureList: [
      '15 000+ chaînes en direct',
      '80 000+ films et séries en VOD',
      'Replay 7 jours',
      'Jusqu’à 4 écrans simultanés',
      'Qualité 4K UHD, FHD et HD',
    ],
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
    name: 'Installer Iron TV Pro ou Iron TV Max sur Android TV, mobile, tablette ou Fire TV Stick',
    description:
      'Téléchargez l’APK Iron TV Pro ou Iron TV Max depuis la page Télécharger, ouvrez le fichier sur votre appareil Android (TV, mobile, tablette, box ou Fire TV Stick), puis connectez-vous avec les accès reçus sur WhatsApp.',
    steps: android.steps,
    path: '/guide',
  })
}

export function breadcrumbSchema(items: { name: string; path: string }[]): JsonLdNode {
  const last = items[items.length - 1]
  return {
    '@type': 'BreadcrumbList',
    '@id': `${absoluteUrl(last?.path ?? '/')}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}

export function blogPostingSchema(post: BlogPost): JsonLdNode {
  const url = absoluteUrl(`/blog/${post.slug}`)
  const body = post.sections.flatMap((section) => [section.heading, ...section.paragraphs]).join(' ')

  return {
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    url,
    headline: post.title,
    description: post.excerpt,
    image: {
      '@type': 'ImageObject',
      url: absoluteUrl(ogImageUrl(post.title, post.excerpt)),
      width: 1200,
      height: 630,
    },
    articleSection: post.category,
    keywords: post.tags.join(', '),
    wordCount: body.split(/\s+/).filter(Boolean).length,
    isAccessibleForFree: true,
    datePublished: post.dateIso,
    dateModified: post.updatedIso,
    inLanguage: SITE.language,
    author: { '@id': ORGANIZATION_ID },
    publisher: { '@id': ORGANIZATION_ID },
    mainEntityOfPage: { '@id': `${url}#webpage` },
    isPartOf: { '@id': `${absoluteUrl('/blog')}#blog` },
  }
}

export function blogRefSchema(): JsonLdNode {
  const url = absoluteUrl('/blog')

  return {
    '@type': 'Blog',
    '@id': `${url}#blog`,
    url,
    name: 'Blog Iron TV Pro',
    inLanguage: SITE.language,
    publisher: { '@id': ORGANIZATION_ID },
  }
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
      const postUrl = absoluteUrl(`/blog/${post.slug}`)
      return {
        '@type': 'BlogPosting',
        '@id': `${postUrl}#article`,
        url: postUrl,
        headline: post.title,
        description: post.excerpt,
        articleSection: post.category,
        keywords: post.tags.join(', '),
        datePublished: post.dateIso,
        dateModified: post.updatedIso,
        inLanguage: SITE.language,
      }
    }),
  }
}

export const homeFaqSchema = () => faqPageSchema(HOME_FAQ, '/')
export const tarifsFaqSchema = () => faqPageSchema(TARIFS_FAQ, '/tarifs')
export const telechargerFaqSchema = () => faqPageSchema(TELECHARGER_FAQ, '/telecharger')
export const guideFaqSchema = () => faqPageSchema([...GUIDE_TROUBLESHOOT, ...GUIDE_FAQ], '/guide')
export const contactFaqSchema = () => faqPageSchema(CONTACT_FAQ, '/contact')
export const blogFaqSchema = () => faqPageSchema(BLOG_FAQ, '/blog')
