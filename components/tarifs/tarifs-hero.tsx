import Link from 'next/link'
import { ArrowDownRight, ArrowRight } from 'lucide-react'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { Container } from '@/components/container'

export function TarifsHero() {
  return (
    <section className="hero-mesh text-white">
      <Container className="grid gap-12 py-16 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:py-24">
        <div>
          <Breadcrumbs
            variant="hero"
            items={[
              { name: 'Accueil', path: '/' },
              { name: 'Tarifs', path: '/tarifs' },
            ]}
          />
          <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-brand-tint">Tarifs &amp; abonnements</p>
          <h1 className="mt-4 text-balance text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-[64px]">
            Votre durée.
            <br />
            Vos écrans.
            <br />
            <span className="text-brand-tint">Votre formule.</span>
          </h1>
          <p className="mt-6 max-w-lg text-pretty text-lg leading-relaxed text-white/75">
            Comparez les formules disponibles selon la durée et le nombre d’écrans. Trouvez le format qui correspond à
            votre utilisation.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Link
              href="#selection"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-[15px] font-semibold text-navy transition-colors hover:bg-brand-soft"
            >
              Explorer les formules
              <ArrowDownRight className="size-5" aria-hidden="true" />
            </Link>
            <Link
              href="#comparatif"
              className="inline-flex items-center gap-2 text-[15px] font-semibold text-white/90 underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              Voir le comparatif
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-8 backdrop-blur">
          <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-brand-tint">
            Une offre qui vous ressemble
          </p>
          <dl className="mt-6 divide-y divide-white/10">
            <div className="flex items-center gap-5 pb-6">
              <dt className="sr-only">Durées disponibles</dt>
              <span
                className="text-5xl font-extrabold leading-none text-brand-tint sm:text-6xl"
                aria-hidden="true"
              >
                4
              </span>
              <div>
                <dd className="text-lg font-bold">durées au choix</dd>
                <dd className="text-sm text-white/60">3 · 6 · 12 · 24 mois</dd>
              </div>
            </div>
            <div className="flex items-center gap-5 py-6">
              <dt className="sr-only">Formats d’utilisation</dt>
              <span
                className="text-5xl font-extrabold leading-none text-brand-tint sm:text-6xl"
                aria-hidden="true"
              >
                4
              </span>
              <div>
                <dd className="text-lg font-bold">formats d’utilisation</dd>
                <dd className="text-sm text-white/60">1 · 2 · 3 · 4 écrans simultanés</dd>
              </div>
            </div>
          </dl>
          <p className="mt-2 border-t border-white/10 pt-6 text-[13px] text-white/60">
            Choix de l’application Pro ou Max à confirmer selon votre offre.
          </p>
        </div>
      </Container>
    </section>
  )
}
