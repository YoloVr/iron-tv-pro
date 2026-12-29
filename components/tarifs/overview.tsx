import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Container } from '@/components/container'
import { DURATIONS, PRICES, SCREENS, formatEuro, planHref, screensLabel } from '@/lib/plans'

const SHARED_OFFERS = SCREENS.filter((screens) => screens > 1)

export function TarifsOverview() {
  return (
    <section id="comparatif" className="scroll-mt-24 border-b border-border bg-white py-16 sm:py-24">
      <Container>
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-brand">02 / Vue d’ensemble</p>
            <h2 className="mt-3 text-balance text-3xl font-extrabold tracking-tight text-navy sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
              Toutes les durées.
              <br />
              Tous les formats.
            </h2>
          </div>
          <p className="text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Comparez les prix totaux pour 3, 6, 12 et 24 mois, selon le nombre de connexions simultanées.
          </p>
        </div>

        <p className="mt-10 text-[13px] leading-relaxed text-muted-foreground sm:hidden">
          Faites défiler le tableau horizontalement pour voir toutes les formules.
        </p>

        <div
          role="region"
          aria-label="Tableau comparatif des prix par durée et nombre d’écrans"
          tabIndex={0}
          className="mt-3 overflow-x-auto rounded-2xl border border-border bg-white card-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 sm:mt-10"
        >
          <table className="w-full min-w-[680px] border-collapse text-left">
            <caption className="border-b border-border bg-muted/60 px-6 py-4 text-left text-[13px] text-muted-foreground">
              Prix total de l’abonnement par durée et nombre de connexions simultanées
            </caption>
            <thead>
              <tr className="bg-navy text-sm font-semibold text-white">
                <th scope="col" className="sticky left-0 z-10 bg-navy px-6 py-4 text-left">
                  Durée
                </th>
                {SCREENS.map((screens) => (
                  <th key={screens} scope="col" className="px-4 py-4 text-center">
                    {screensLabel(screens)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {DURATIONS.map((duration) => (
                <tr key={duration} className="border-t border-border">
                  <th
                    scope="row"
                    className="sticky left-0 z-10 bg-muted px-6 py-4 text-left text-[15px] font-bold text-navy"
                  >
                    {duration} mois
                  </th>
                  {SCREENS.map((screens) => (
                    <td key={screens} className="px-4 py-4 text-center">
                      <Link
                        href={planHref(duration, screens)}
                        className="text-[15px] font-semibold text-brand underline-offset-4 hover:underline"
                        aria-label={`Choisir la formule ${duration} mois, ${screensLabel(screens)} : ${formatEuro(PRICES[duration][screens])}`}
                      >
                        {formatEuro(PRICES[duration][screens])}
                      </Link>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 grid gap-8 rounded-2xl border border-border bg-muted/60 p-6 sm:p-8 lg:grid-cols-[1.35fr_repeat(3,1fr)] lg:items-center">
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-brand">Multi-écrans / 12 mois</p>
            <h3 className="mt-2 text-xl font-extrabold text-navy">12 mois, à partager sur plusieurs écrans.</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Retrouvez les offres 12 mois de l’accueil, synchronisées avec les prix de cette page.
            </p>
          </div>
          {SHARED_OFFERS.map((screens) => (
            <Link
              key={screens}
              href={planHref(12, screens)}
              className="group rounded-2xl border border-border bg-white p-5 transition-colors hover:border-brand/40"
            >
              <p className="text-sm text-muted-foreground">12 Mois</p>
              <p className="mt-1 flex items-center justify-between gap-2 text-2xl font-extrabold text-navy">
                {formatEuro(PRICES[12][screens])}
                <ArrowRight
                  className="size-4 text-brand transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </p>
              <p className="mt-1 text-[13px] text-muted-foreground">Abonnement 12 mois · {screensLabel(screens)}</p>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  )
}
