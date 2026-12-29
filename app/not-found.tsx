import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, Compass } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Page introuvable (404)',
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return (
    <div className="hero-mesh flex min-h-[60vh] items-center text-white">
      <div className="mx-auto max-w-xl px-5 py-20 text-center">
        <span className="mx-auto flex size-16 items-center justify-center rounded-2xl border border-white/15 bg-white/10">
          <Compass className="size-8 text-brand-tint" aria-hidden="true" />
        </span>
        <p className="mt-6 text-[13px] font-bold uppercase tracking-[0.16em] text-brand-tint">Erreur 404</p>
        <h1 className="mt-3 text-balance text-3xl font-extrabold tracking-tight sm:text-4xl">
          Cette page n’est plus à l’antenne.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-pretty text-lg leading-relaxed text-white/75">
          Le lien que vous avez suivi n’existe pas ou a été déplacé. Retrouvez nos formules, le guide d’installation ou
          l’accueil depuis les liens ci-dessous.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-[15px] font-semibold text-navy transition-colors hover:bg-brand-soft"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Retour à l’accueil
          </Link>
          <Link
            href="/tarifs"
            className="inline-flex items-center gap-2 rounded-xl border border-white/35 px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-white/10"
          >
            Voir les tarifs
          </Link>
          <Link
            href="/guide"
            className="inline-flex items-center gap-2 rounded-xl border border-white/35 px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-white/10"
          >
            Guide d’installation
          </Link>
        </div>
      </div>
    </div>
  )
}
