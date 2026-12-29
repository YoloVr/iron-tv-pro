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

export const FEED_ALTERNATE = { 'application/rss+xml': [{ url: '/blog/rss.xml', title: 'Blog Iron TV Pro' }] }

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
  type?: 'website' | 'article'
  publishedTime?: string
  modifiedTime?: string
  section?: string
  tags?: string[]
  noIndex?: boolean
}

export function buildMetadata({
  title,
  description,
  path,
  keywords,
  type = 'website',
  publishedTime,
  modifiedTime,
  section,
  tags,
  noIndex = false,
}: PageSeo): Metadata {
  const url = absoluteUrl(path)
  const image = buildSocialImage(title, description)
  const baseOpenGraph = {
    locale: SITE.locale,
    url,
    siteName: SITE.name,
    title,
    description,
    images: [image],
  }

  return {
    title: path === '/' ? { absolute: title } : title,
    description,
    ...(keywords?.length ? { keywords } : {}),
    ...(noIndex ? {} : { alternates: { canonical: url, types: FEED_ALTERNATE } }),
    openGraph:
      type === 'article'
        ? {
            ...baseOpenGraph,
            type: 'article',
            publishedTime,
            modifiedTime,
            section,
            tags,
          }
        : {
            ...baseOpenGraph,
            type: 'website',
          },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image.url],
    },
    robots: noIndex ? NOINDEX_ROBOTS : INDEXABLE_ROBOTS,
  }
}
