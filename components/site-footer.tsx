import Link from 'next/link'
import { ArrowUpRight, MessageCircle, Smartphone, Star, Tv, Wifi } from 'lucide-react'
import { Logo } from '@/components/brand/logo'
import { Container } from '@/components/container'
import { WHATSAPP_DISPLAY, whatsappLink } from '@/lib/content'

const NAVIGATION = [
  { href: '/#fonctionnalites', label: 'Fonctionnalités' },
  { href: '/tarifs', label: 'Tarifs' },
  { href: '/#faq', label: 'FAQ' },
  { href: '/guide', label: "Guide d'installation" },
  { href: '/blog', label: 'Blog & guides' },
  { href: '/telecharger', label: 'Télécharger' },
  { href: '/espace-client', label: 'Espace Client' },
]

const LEGAL = [
  { href: '/legal/mentions-legales', label: 'Mentions légales' },
  { href: '/legal/cgv', label: 'Conditions Générales de Vente' },
  { href: '/legal/confidentialite', label: 'Politique de confidentialité' },
  { href: '/legal/cookies', label: 'Politique de cookies' },
  { href: '/legal/dmca', label: 'DMCA' },
]

const COMPAT = [
  { icon: Tv, label: 'Android TV & Google TV' },
  { icon: Smartphone, label: 'Mobile & Tablette Android' },
  { icon: Wifi, label: 'Box Android & Fire TV Stick' },
]

export function SiteFooter() {
  return (
    <footer className="bg-ink text-slate-300">
      <div className="h-1 bg-gradient-to-r from-brand via-promo to-warn" aria-hidden="true" />
      <Container className="py-14 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          <div>
            <Link href="/" aria-label="Iron TV Pro, accueil" className="inline-flex">
              <Logo inverted />
            </Link>
            <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-slate-400">
              <strong className="font-semibold text-white">Iron TV Pro</strong>, le service IPTV premium. Accédez à
              vos chaînes favorites, films et sports depuis n’importe quel appareil, partout dans le monde.
            </p>
            <p className="mt-5 flex items-center gap-2 text-sm text-slate-400">
              <span className="flex text-warn" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="size-4 fill-current" />
                ))}
              </span>
              <span>4,9/5 · +2 400 avis</span>
            </p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-lg border border-success/30 bg-success/10 px-3 py-1.5 text-[13px] font-medium text-emerald-300">
              <span className="size-2 rounded-full bg-emerald-400" aria-hidden="true" />
              Support en ligne maintenant
            </p>
          </div>

          <nav aria-label="Navigation du pied de page">
            <h2 className="text-[15px] font-bold text-white">Navigation</h2>
            <ul className="mt-4 space-y-3 text-[15px] text-slate-400">
              {NAVIGATION.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="inline-flex items-center gap-1.5 transition-colors hover:text-white">
                    <span aria-hidden="true" className="text-slate-500">
                      →
                    </span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Informations légales">
            <h2 className="text-[15px] font-bold text-white">Légal</h2>
            <ul className="mt-4 space-y-3 text-[15px] text-slate-400">
              {LEGAL.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-[15px] font-bold text-white">Contact</h2>
            <ul className="mt-4 space-y-3 text-[15px] text-slate-400">
              <li>
                <Link href="/contact" className="inline-flex items-center gap-1.5 transition-colors hover:text-white">
                  Contacter notre équipe
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
              <li>
                <a
                  href={whatsappLink('Bonjour, j’ai une question sur Iron TV.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  WhatsApp · {WHATSAPP_DISPLAY}
                </a>
              </li>
            </ul>
            <a
              href={whatsappLink('Bonjour, je souhaite des informations sur un abonnement Iron TV.')}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-lg border border-success/30 bg-success/10 px-3 py-2 text-[13px] font-medium text-emerald-300 transition-colors hover:border-success/60 hover:bg-success/20"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              Commander sur WhatsApp · {WHATSAPP_DISPLAY}
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-6 border-t border-white/10 pt-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-400">
            <span className="text-[13px] font-semibold uppercase tracking-wider text-slate-400">Compatible avec</span>
            {COMPAT.map(({ icon: Icon, label }) => (
              <span key={label} className="inline-flex items-center gap-2">
                <Icon className="size-4 text-brand-tint" aria-hidden="true" />
                {label}
              </span>
            ))}
          </div>
          <Link
            href="/contact#support"
            className="inline-flex items-center justify-between gap-6 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm transition-colors hover:border-white/20 hover:bg-white/10"
          >
            <span className="flex items-center gap-2.5">
              <span className="size-2 rounded-full bg-emerald-400" aria-hidden="true" />
              <span>
                <span className="block text-[12px] text-slate-400">Statut du serveur</span>
                <span className="block font-semibold text-white">Consulter la disponibilité</span>
              </span>
            </span>
            <ArrowUpRight className="size-4 text-slate-400" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-white/10 pt-6 text-[13px] text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Iron TV Pro. Tous droits réservés.</p>
          <p>Service destiné à un usage personnel uniquement.</p>
        </div>
      </Container>
    </footer>
  )
}
