import type { MetadataRoute } from 'next'
import { BLOG_POSTS } from '@/lib/content'
import { LEGAL_SLUGS } from '@/lib/legal'
import { absoluteUrl, ogImageUrl } from '@/lib/site'

type SitemapEntry = {
  path: string
  lastModified: string
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency']
  priority: number
  images?: string[]
}

const LATEST_BLOG_DATE = BLOG_POSTS.reduce(
  (latest, post) => (post.updatedIso > latest ? post.updatedIso : latest),
  BLOG_POSTS[0]?.updatedIso ?? '2026-12-29',
)

const PAGES: SitemapEntry[] = [
  {
    path: '/',
    lastModified: LATEST_BLOG_DATE,
    changeFrequency: 'weekly',
    priority: 1,
    images: ['/images/hero-devices.webp'],
  },
  { path: '/tarifs', lastModified: '2026-12-20', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/telecharger', lastModified: '2026-12-20', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/guide', lastModified: '2026-12-15', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/blog', lastModified: LATEST_BLOG_DATE, changeFrequency: 'weekly', priority: 0.6 },
  { path: '/contact', lastModified: '2026-12-10', changeFrequency: 'yearly', priority: 0.5 },
  { path: '/espace-client', lastModified: '2026-12-10', changeFrequency: 'yearly', priority: 0.4 },
]

export default function sitemap(): MetadataRoute.Sitemap {
  const legalPages: SitemapEntry[] = LEGAL_SLUGS.map((slug) => ({
    path: `/legal/${slug}`,
    lastModified: '2026-11-01',
    changeFrequency: 'yearly',
    priority: 0.2,
  }))

  const blogPosts: SitemapEntry[] = BLOG_POSTS.map((post) => ({
    path: `/blog/${post.slug}`,
    lastModified: post.updatedIso,
    changeFrequency: 'monthly',
    priority: 0.6,
    images: [ogImageUrl(post.seoTitle, post.excerpt)],
  }))

  return [...PAGES, ...blogPosts, ...legalPages].map((page) => ({
    url: absoluteUrl(page.path),
    lastModified: page.lastModified,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
    ...(page.images ? { images: page.images.map((image) => absoluteUrl(image)) } : {}),
  }))
}
