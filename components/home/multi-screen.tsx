'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { Container } from '@/components/container'
import { SectionHeading } from '@/components/section-heading'
import {
  DURATIONS,
  PLAN_FEATURES,
  PRICES,
  SCREENS,
  formatEuro,
  perScreen,
  planHref,
  screensLabel,
  type Screens,
} from '@/lib/plans'
import { cn } from '@/lib/utils'

const MULTI_SCREENS = SCREENS.filter((value): value is Screens => value > 1)

export function MultiScreen() {
  const [screens, setScreens] = useState<Screens>(2)

  return (
    <section id="multi-ecrans" className="scroll-mt-24 bg-muted/70 py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Options multi-écrans"
          title="Regardez sur plusieurs écrans"
          description="Choisissez le nombre d’écrans, puis la durée de votre abonnement."
        />

        <div className="mt-8 flex justify-center">
          <div
            role="group"
            aria-label="Nombre d’écrans simultanés"
            className="inline-flex rounded-2xl border border-border bg-white p-1.5 shadow-sm"
          >
            {MULTI_SCREENS.map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={screens === value}
                onClick={() => setScreens(value)}
                className={cn(
                  'min-w-24 rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors',
                  screens === value ? 'bg-brand text-white shadow' : 'text-navy hover:bg-muted',
                )}
              >
                {value} écrans
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {DURATIONS.map((duration) => {
            const price = PRICES[duration][screens]
            const monthly = perScreen(price, duration, screens)

            return (
              <article
                key={duration}
                className="flex flex-col rounded-3xl border border-border bg-white p-7 card-shadow"
              >
                <h3 className="text-xl font-extrabold text-navy">{duration} Mois</h3>
                <p className="mt-1 text-sm text-muted-foreground">{screensLabel(screens)} simultanés</p>

                <p className="mt-6 text-[38px] font-extrabold leading-none tracking-tight text-navy">
                  {formatEuro(price)}
                </p>
                <p className="mt-3 rounded-lg bg-muted px-3 py-2.5 text-sm text-muted-foreground">
                  soit {monthly.toFixed(2).replace('.', ',')} € / mois / écran
                </p>

                <ul className="mt-5 flex-1 space-y-2.5 text-[15px]">
                  {PLAN_FEATURES.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />
                      <span className="text-slate-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={planHref(duration, screens)}
                  className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-brand-strong"
                >
                  {duration === 24 ? 'Choisir cette offre' : 'Achetez maintenant'}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <p className="mt-3 text-center text-[12px] text-muted-foreground">
                  Commande sur WhatsApp · Activation immédiate
                </p>
              </article>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
