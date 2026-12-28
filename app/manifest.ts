import type { MetadataRoute } from 'next'
import { SITE } from '@/lib/site'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Iron TV Pro — Abonnements Iron TV Pro & Iron TV Max',
    short_name: 'Iron TV Pro',
    description: SITE.description,
    lang: SITE.language,
    dir: 'ltr',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: SITE.backgroundColor,
    theme_color: SITE.themeColor,
    categories: ['entertainment', 'video'],
    icons: [
      { src: '/icon-light-32x32.png', sizes: '32x32', type: 'image/png', purpose: 'any' },
      { src: '/icon-dark-32x32.png', sizes: '32x32', type: 'image/png', purpose: 'any' },
      { src: '/apple-icon.png', sizes: '180x180', type: 'image/png', purpose: 'any' },
      { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' },
    ],
  }
}
