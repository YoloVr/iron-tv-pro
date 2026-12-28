import { Check, Minus } from 'lucide-react'
import { Container } from '@/components/container'
import { SectionHeading } from '@/components/section-heading'
import { COMPARISON_ROWS } from '@/lib/content'

const PILLS = ['Une seule offre.', 'Un seul accès.', 'Un seul prix.']

export function Comparison() {
  return (
    <section className="border-y border-border bg-muted/70 py-16 sm:py-24" aria-labelledby="comparison-heading">
      <Container>
        <SectionHeading
          eyebrow="Comparaison"
          title={<span id="comparison-heading">Pourquoi choisir notre abonnement ?</span>}
          description="Comparez une seule plateforme IPTV premium avec plusieurs abonnements séparés, plus chers et moins pratiques."
        />

        {/* Desktop table */}
        <div className="mx-auto mt-12 hidden max-w-5xl lg:block">
          <div className="grid grid-cols-[1.05fr_1.1fr_1fr] items-stretch">
            <div className="flex items-center rounded-tl-2xl border border-r-0 border-border bg-white px-6 py-5 text-[13px] font-bold uppercase tracking-wider text-navy">
              Fonctionnalités
            </div>
            <div className="relative -my-4 flex items-center justify-between rounded-t-2xl bg-gradient-to-b from-brand to-brand-strong px-6 py-7 text-white shadow-xl shadow-brand/25">
              <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider">
                Recommandé
              </span>
              <span className="text-lg font-extrabold">Iron TV Pro</span>
            </div>
            <div className="flex items-center rounded-tr-2xl border border-l-0 border-border bg-white px-6 py-5 text-[13px] font-bold uppercase tracking-wider text-navy">
              Autres services
            </div>

            {COMPARISON_ROWS.map((row, index) => {
              const last = index === COMPARISON_ROWS.length - 1
              return (
                <div key={row.feature} className="contents">
                  <div
                    className={`flex items-center border border-r-0 border-t-0 border-border bg-white px-6 py-5 text-[15px] font-bold text-navy ${
                      last ? 'rounded-bl-2xl' : ''
                    }`}
                  >
                    {row.feature}
                  </div>
                  <div
                    className={`flex items-center gap-3 border-t border-white/15 bg-gradient-to-b from-brand to-brand-strong px-6 py-5 text-[15px] font-semibold text-white ${
                      last ? 'rounded-b-2xl shadow-xl shadow-brand/25' : ''
                    }`}
                  >
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-white/20">
                      <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
                    </span>
                    {row.pro}
                  </div>
                  <div
                    className={`flex items-center gap-3 border border-l-0 border-t-0 border-border bg-white px-6 py-5 text-[15px] text-muted-foreground ${
                      last ? 'rounded-br-2xl' : ''
                    }`}
                  >
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full border border-border bg-muted">
                      <Minus className="size-3.5" aria-hidden="true" />
                    </span>
                    {row.other}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Mobile cards */}
        <ul className="mx-auto mt-10 max-w-xl space-y-4 lg:hidden">
          {COMPARISON_ROWS.map((row) => (
            <li key={row.feature} className="overflow-hidden rounded-2xl border border-border bg-white">
              <p className="border-b border-border px-5 py-3.5 text-sm font-bold uppercase tracking-wide text-navy">
                {row.feature}
              </p>
              <div className="flex items-start gap-3 bg-brand-soft px-5 py-4">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                  <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                </span>
                <p className="text-[15px] font-semibold text-navy">
                  <span className="sr-only">Iron TV Pro : </span>
                  {row.pro}
                </p>
              </div>
              <div className="flex items-start gap-3 px-5 py-4">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border border-border bg-muted text-muted-foreground">
                  <Minus className="size-3" aria-hidden="true" />
                </span>
                <p className="text-[15px] text-muted-foreground">
                  <span className="sr-only">Autres services : </span>
                  {row.other}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <ul className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {PILLS.map((pill) => (
            <li
              key={pill}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-2 text-sm font-semibold text-navy shadow-sm"
            >
              <span className="size-1.5 rounded-full bg-brand" aria-hidden="true" />
              {pill}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
