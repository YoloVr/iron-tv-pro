import type { MetadataRoute } from 'next'
import { LEGAL_SLUGS } from '@/lib/legal'
import { absoluteUrl } from '@/lib/site'

type SitemapEntry = {
  path: string
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency']
  priority: number
}

const PAGES: SitemapEntry[] = [
  { path: '/', changeFrequency: 'weekly', priority: 1 },
  { path: '/tarifs', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/telecharger', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/guide', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/blog', changeFrequency: 'weekly', priority: 0.6 },
  { path: '/contact', changeFrequency: 'yearly', priority: 0.5 },
  { path: '/espace-client', changeFrequency: 'yearly', priority: 0.4 },
]

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()

  const legalPages: SitemapEntry[] = LEGAL_SLUGS.map((slug) => ({
    path: `/legal/${slug}`,
    changeFrequency: 'yearly',
    priority: 0.2,
  }))

  return [...PAGES, ...legalPages].map((page) => ({
    url: absoluteUrl(page.path),
    lastModified,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }))
}
