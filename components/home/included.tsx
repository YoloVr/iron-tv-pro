import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Container } from '@/components/container'
import { SectionHeading } from '@/components/section-heading'
import { ToneIcon } from '@/components/tone-icon'
import { INCLUDED } from '@/lib/content'

export function Included() {
  return (
    <section id="fonctionnalites" className="scroll-mt-24 bg-muted/70 py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Pensé pour votre confort"
          title="Tout ce qui est inclus dans votre abonnement"
          description="Une seule plateforme, une navigation simple et des contenus accessibles sur vos écrans."
        />

        <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {INCLUDED.map((item) => (
            <li key={item.n} className="relative rounded-2xl border border-border bg-white p-7 card-shadow">
              <span
                className="pointer-events-none absolute right-6 top-5 select-none text-navy/[0.06]"
                aria-hidden="true"
              >
                <svg viewBox="0 0 72 48" className="h-12 w-[4.5rem]" fill="currentColor" focusable="false">
                  <text
                    x="72"
                    y="43"
                    textAnchor="end"
                    fontSize="48"
                    fontWeight="900"
                    letterSpacing="-1.2"
                    fontFamily="inherit"
                  >
                    {item.n}
                  </text>
                </svg>
              </span>
              <ToneIcon icon={item.icon} tone={item.tone} />
              <h3 className="mt-5 text-lg font-bold text-navy">{item.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{item.text}</p>
            </li>
          ))}
        </ul>

        <div className="mt-10 text-center">
          <Link
            href="/tarifs"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-brand-strong"
          >
            Voir les offres
            <ArrowRight className="size-5" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </section>
  )
}
