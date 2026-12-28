import type { Metadata } from 'next'
import { SITE, absoluteUrl, ogImageUrl } from '@/lib/site'

export const INDEXABLE_ROBOTS: Metadata['robots'] = {
  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1,
  },
}

export const NOINDEX_ROBOTS: Metadata['robots'] = {
  index: false,
  follow: false,
  googleBot: {
    index: false,
    follow: false,
  },
}

export function buildSocialImage(title: string, subtitle: string) {
  return {
    url: absoluteUrl(ogImageUrl(title, subtitle)),
    width: 1200,
    height: 630,
    alt: `${title} — ${SITE.name}`,
    type: 'image/png',
  }
}

type PageSeo = {
  title: string
  description: string
  path: string
  keywords?: string[]
}

export function buildMetadata({ title, description, path, keywords }: PageSeo): Metadata {
  const url = absoluteUrl(path)
  const image = buildSocialImage(title, description)

  return {
    title: path === '/' ? { absolute: title } : title,
    description,
    ...(keywords?.length ? { keywords } : {}),
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      locale: SITE.locale,
      url,
      siteName: SITE.name,
      title,
      description,
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image.url],
    },
    robots: INDEXABLE_ROBOTS,
  }
}
