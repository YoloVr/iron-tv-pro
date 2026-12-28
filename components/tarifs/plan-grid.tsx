import Link from 'next/link'
import { ArrowUpRight, Check } from 'lucide-react'
import { Container } from '@/components/container'
import {
  DURATIONS,
  PRICES,
  SCREENS,
  formatEuro,
  perScreen,
  planHref,
  screensLabel,
} from '@/lib/plans'
import { cn } from '@/lib/utils'

export function PlanGrid() {
  return (
    <section id="selection" className="scroll-mt-24 border-b border-border bg-white py-16 sm:py-24">
      <Container>
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-brand">01 / Votre sélection</p>
            <h2 className="mt-3 text-balance text-3xl font-extrabold tracking-tight text-navy sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
              Plus de choix.
              <br />
              Une comparaison plus simple.
            </h2>
          </div>
          <p className="text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Choisissez votre durée et le nombre de connexions simultanées. Les prix indiqués correspondent au montant
            total pour toute la période.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {DURATIONS.flatMap((duration) =>
            SCREENS.map((screens) => {
              const price = PRICES[duration][screens]
              const monthly = perScreen(price, duration, screens)
              const dark = duration === 12 && screens === 1
              const label = screens === 1 ? 'Individuel' : 'Multi-écrans'

              return (
                <article
                  key={`${duration}-${screens}`}
                  className={cn(
                    'flex flex-col rounded-3xl p-6',
                    dark
                      ? 'bg-gradient-to-b from-navy via-[#2a1e52] to-[#5b1c45] text-white shadow-2xl shadow-navy/30'
                      : 'border border-border bg-white text-navy card-shadow',
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={cn(
                        'text-[11px] font-bold uppercase tracking-[0.12em]',
                        dark ? 'text-white/70' : 'text-muted-foreground',
                      )}
                    >
                      {label}
                    </span>
                    <span
                      className={cn(
                        'rounded-full px-2.5 py-1 text-[11px] font-semibold',
                        dark ? 'bg-white/10 text-white/80' : 'bg-brand-soft text-brand',
                      )}
                    >
                      Prix disponible
                    </span>
                  </div>

                  <h3 className="mt-5 flex items-baseline gap-2">
                    <span className="text-[28px] font-extrabold leading-none tracking-tight">{duration}</span>
                    <span className="text-[18px] font-bold">mois</span>
                  </h3>
                  <p className={cn('mt-2 text-[15px] font-bold', dark ? 'text-brand-tint' : 'text-brand')}>
                    {screensLabel(screens)}
                  </p>
                  <p className={cn('text-[13px]', dark ? 'text-white/60' : 'text-muted-foreground')}>en simultané</p>

                  <p className="mt-5 text-[32px] font-extrabold leading-none tracking-tight">{formatEuro(price)}</p>
                  <p className={cn('mt-2 text-[13px]', dark ? 'text-white/65' : 'text-muted-foreground')}>
                    pour toute la période
                  </p>
                  <p className={cn('mt-1 text-[13px]', dark ? 'text-white/65' : 'text-muted-foreground')}>
                    Soit {monthly.toFixed(2).replace('.', ',')} € / mois / écran en moyenne
                  </p>

                  <ul
                    className={cn(
                      'mt-5 flex-1 space-y-2 border-t pt-5 text-[13px]',
                      dark ? 'border-white/10' : 'border-border',
                    )}
                  >
                    {[
                      `${duration} mois demandés`,
                      `${screens} connexion${screens > 1 ? 's' : ''} simultanée${screens > 1 ? 's' : ''}`,
                      'Version Pro / Max à confirmer',
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check
                          className={cn('mt-0.5 size-3.5 shrink-0', dark ? 'text-brand-tint' : 'text-brand')}
                          strokeWidth={3}
                          aria-hidden="true"
                        />
                        <span className={dark ? 'text-white/80' : 'text-slate-700'}>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={planHref(duration, screens)}
                    className={cn(
                      'mt-5 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-colors',
                      dark ? 'bg-promo text-white hover:bg-promo-strong' : 'bg-brand text-white hover:bg-brand-strong',
                    )}
                  >
                    Choisir cette formule
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </Link>
                </article>
              )
            }),
          )}
        </div>

        <p className="mt-8 max-w-4xl text-[13px] leading-relaxed text-muted-foreground">
          Le montant mensuel par écran est calculé en divisant le prix total par la durée et le nombre d’écrans. Il
          s’agit d’une moyenne indicative, pas d’une mensualité. La commande et ses conditions sont confirmées avec le
          support.
        </p>
      </Container>
    </section>
  )
}
