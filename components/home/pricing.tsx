import Link from 'next/link'
import { ArrowRight, CheckCircle2, Lock, ShieldCheck, Zap } from 'lucide-react'
import { Container } from '@/components/container'
import { PaymentBadges } from '@/components/payment-badges'
import { SectionHeading } from '@/components/section-heading'
import { HOME_OFFERS, PLAN_FEATURES, formatEuro, perScreen, planHref, screensLabel } from '@/lib/plans'
import { cn } from '@/lib/utils'

const GUARANTEES = [
  { icon: ShieldCheck, label: 'Satisfait ou remboursé sous 7 jours', className: 'text-success' },
  { icon: Lock, label: 'Paiement 100% sécurisé', className: 'text-brand' },
  { icon: Zap, label: 'Activation en 5 minutes', className: 'text-warn' },
]

export function Pricing() {
  return (
    <section id="tarifs" className="scroll-mt-24 bg-white py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Tarifs"
          title="Choisissez votre formule"
          description="Tous les plans incluent l’accès complet à l’ensemble des chaînes et fonctionnalités. Activation immédiate après paiement."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {HOME_OFFERS.map((offer) => {
            const monthly = perScreen(offer.price, offer.duration, 1)
            const featured = Boolean(offer.featured)

            return (
              <article
                key={offer.duration}
                className={cn(
                  'relative flex flex-col rounded-3xl p-7',
                  featured
                    ? 'bg-gradient-to-b from-brand to-brand-strong text-white shadow-2xl shadow-brand/30 lg:-my-4 lg:py-11'
                    : 'border border-border bg-white text-navy card-shadow',
                )}
              >
                {offer.badge && (
                  <span
                    className={cn(
                      'absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white shadow-md',
                      featured ? 'bg-promo' : 'bg-navy',
                    )}
                  >
                    {offer.badge}
                  </span>
                )}

                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xl font-extrabold">{offer.duration} Mois</h3>
                  <span
                    className={cn(
                      'rounded-full px-2.5 py-1 text-[12px] font-semibold',
                      featured ? 'bg-white/15 text-white' : 'bg-success-soft text-success',
                    )}
                  >
                    {offer.save}
                  </span>
                </div>

                <div className="mt-5 flex items-end gap-2">
                  <p className="text-[40px] font-extrabold leading-none tracking-tight">{formatEuro(offer.price)}</p>
                  <p className={cn('pb-1 text-[15px] line-through', featured ? 'text-white/60' : 'text-muted-foreground')}>
                    {formatEuro(offer.compareAt)}
                  </p>
                </div>

                <p
                  className={cn(
                    'mt-3 rounded-lg px-3 py-2.5 text-sm',
                    featured ? 'bg-white/10 text-white/90' : 'bg-muted text-muted-foreground',
                  )}
                >
                  soit {monthly.toFixed(2).replace('.', ',')} € / mois · {screensLabel(1)}
                </p>

                <ul className="mt-5 flex-1 space-y-2.5 text-[15px]">
                  {PLAN_FEATURES.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className={cn('mt-0.5 size-4 shrink-0', featured ? 'text-white' : 'text-success')}
                        aria-hidden="true"
                      />
                      <span className={featured ? 'text-white/95' : 'text-slate-700'}>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex justify-center">
                  <PaymentBadges compact className="justify-center" />
                </div>

                <Link
                  href={planHref(offer.duration, 1)}
                  className={cn(
                    'mt-4 inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-[15px] font-semibold transition-colors',
                    featured
                      ? 'bg-white text-brand hover:bg-brand-soft'
                      : 'bg-brand text-white hover:bg-brand-strong',
                  )}
                >
                  {offer.duration === 24 ? 'Choisir cette offre' : 'Achetez maintenant'}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <p
                  className={cn(
                    'mt-3 flex items-center justify-center gap-1.5 whitespace-nowrap text-center text-[11px]',
                    featured ? 'text-white/75' : 'text-muted-foreground',
                  )}
                >
                  <Lock className="size-3" aria-hidden="true" />
                  Paiement sécurisé · Activation immédiate
                </p>
              </article>
            )
          })}
        </div>

        <ul className="mt-14 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-10">
          {GUARANTEES.map(({ icon: Icon, label, className }) => (
            <li key={label} className="flex items-center gap-2 text-[15px] text-slate-700">
              <Icon className={cn('size-5', className)} aria-hidden="true" />
              {label}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
