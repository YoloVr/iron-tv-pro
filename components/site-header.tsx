'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, User, X } from 'lucide-react'
import { Logo } from '@/components/brand/logo'
import { Container } from '@/components/container'
import { NAV_LINKS, PROMO } from '@/lib/content'
import { cn } from '@/lib/utils'

function isActive(pathname: string, href: string) {
  if (href.includes('#')) return false
  if (href === '/') return pathname === '/'
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function SiteHeader() {
  const pathname = usePathname()
  const [promoVisible, setPromoVisible] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      {promoVisible && (
        <div className="relative bg-promo text-white">
          <Container className="flex min-h-11 flex-wrap items-center justify-center gap-x-2 gap-y-1 py-2 pr-10 text-center text-[13px] leading-snug">
            <span className="rounded-full bg-promo-strong px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide">
              Noël
            </span>
            <span>
              <strong className="font-semibold">Offre de Noël : 24 mois à 69,99 €</strong>{' '}
              <span className="text-white">Au lieu de 139,99 € – Économisez 50 % !</span>
            </span>
            <Link href={PROMO.href} className="font-semibold underline underline-offset-4 hover:text-white/90">
              {PROMO.cta} →
            </Link>
          </Container>
          <button
            type="button"
            onClick={() => setPromoVisible(false)}
            aria-label="Fermer l’offre de Noël"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-white/80 transition-colors hover:bg-white/15 hover:text-white"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>
      )}

      <header className="sticky top-0 z-50 border-b border-border bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/90">
        <Container className="flex h-20 items-center justify-between gap-6">
          <Link href="/" aria-label="Iron TV Pro, accueil" className="shrink-0" onClick={() => setMenuOpen(false)}>
            <Logo />
          </Link>

          <nav aria-label="Navigation principale" className="hidden lg:block">
            <ul className="flex items-center gap-7 text-[15px]">
              {NAV_LINKS.map((link) => {
                const active = isActive(pathname, link.href)
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'pb-1 font-medium text-navy/80 transition-colors hover:text-brand',
                        active && 'border-b-2 border-brand text-brand',
                      )}
                    >
                      {link.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/tarifs"
              className="hidden items-center rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-strong sm:inline-flex"
            >
              S’abonner
            </Link>
            <Link
              href="/espace-client"
              aria-label="Espace client"
              className="hidden size-10 items-center justify-center rounded-xl border border-border text-brand transition-colors hover:border-brand/40 hover:bg-brand-soft sm:inline-flex"
            >
              <User className="size-5" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              className="inline-flex size-11 items-center justify-center rounded-xl border border-border text-navy transition-colors hover:bg-muted lg:hidden"
            >
              {menuOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            </button>
          </div>
        </Container>

        {menuOpen && (
          <div id="mobile-menu" className="border-t border-border bg-white lg:hidden">
            <Container className="py-4">
              <nav aria-label="Navigation mobile">
                <ul className="flex flex-col">
                  {NAV_LINKS.map((link) => {
                    const active = isActive(pathname, link.href)
                    return (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          onClick={() => setMenuOpen(false)}
                          aria-current={active ? 'page' : undefined}
                          className={cn(
                            'block rounded-lg px-3 py-3 text-base font-medium text-navy transition-colors hover:bg-brand-soft hover:text-brand',
                            active && 'bg-brand-soft text-brand',
                          )}
                        >
                          {link.label}
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              </nav>
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                <Link
                  href="/tarifs"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center justify-center rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white hover:bg-brand-strong"
                >
                  S’abonner
                </Link>
                <Link
                  href="/espace-client"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-semibold text-navy hover:bg-muted"
                >
                  <User className="size-4" aria-hidden="true" />
                  Espace client
                </Link>
              </div>
            </Container>
          </div>
        )}
      </header>
    </>
  )
}
