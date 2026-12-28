import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Abonnement IRON TV PRO® | Site Officiel France - Promo -50%',
    template: '%s | Iron TV Pro',
  },
  description:
    'Abonnement Iron TV Pro et Iron TV Max : 15 000+ chaînes en direct, 80 000+ films et séries, 4K UHD sur tous vos écrans. Activation en 5 minutes, support 24h/24.',
  applicationName: 'Iron TV Pro',
  generator: 'v0.app',
  openGraph: {
    locale: 'fr_FR',
    type: 'website',
    siteName: 'Iron TV Pro',
    title: 'Abonnement IRON TV PRO® | Site Officiel France - Promo -50%',
    description:
      '15 000+ chaînes en direct, 80 000+ films et séries, 4K UHD sur tous vos écrans. Activation en 5 minutes, support 24h/24.',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#0d2552',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className="bg-background">
      <body className={`${inter.variable} min-h-screen bg-background font-sans text-foreground antialiased`}>
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-white"
        >
          Aller au contenu principal
        </a>
        <SiteHeader />
        <main id="contenu">{children}</main>
        <SiteFooter />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
