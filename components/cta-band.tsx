import Link from 'next/link'
import { ArrowRight, CheckCircle2, Phone } from 'lucide-react'
import { Container } from '@/components/container'

const REASSURANCE = ['Activation instantanée', 'Commande sur WhatsApp', 'Sans engagement']

export function CtaBand() {
  return (
    <section className="cta-mesh text-white" aria-labelledby="cta-heading">
      <Container className="py-16 text-center sm:py-24">
        <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/90">
          <span className="size-1.5 rounded-full bg-warn" aria-hidden="true" />
          Offres Iron TV · Disponible sur Iron TV Pro
        </p>
        <h2
          id="cta-heading"
          className="mx-auto mt-6 max-w-2xl text-balance text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"
        >
          Prêt à regarder{' '}
          <span className="relative inline-block">
            sans limites ?
            <span className="absolute inset-x-0 -bottom-1.5 h-1.5 rounded-full bg-warn" aria-hidden="true" />
          </span>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-pretty text-lg leading-relaxed text-white/85">
          Rejoignez +12 000 abonnés et accédez dès aujourd’hui à toutes vos chaînes préférées en 4K.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/tarifs"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-7 py-4 text-base font-semibold text-navy transition-colors hover:bg-brand-soft sm:w-auto"
          >
            S’abonner maintenant
            <ArrowRight className="size-5" aria-hidden="true" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/40 px-7 py-4 text-base font-semibold text-white transition-colors hover:bg-white/10 sm:w-auto"
          >
            <Phone className="size-4" aria-hidden="true" />
            Nous contacter
          </Link>
        </div>
        <ul className="mt-9 flex flex-wrap items-center justify-center gap-3">
          {REASSURANCE.map((item) => (
            <li
              key={item}
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-sm text-white/90"
            >
              <CheckCircle2 className="size-4 text-white" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
