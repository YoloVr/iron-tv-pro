import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Container } from '@/components/container'
import { FaqAccordion } from '@/components/faq-accordion'
import { TARIFS_FAQ } from '@/lib/content'

export function TarifsChoosing() {
  return (
    <section className="bg-muted/70 py-16 sm:py-24">
      <Container className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:gap-14">
        <div>
          <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-brand">03 / Bien choisir</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">Un choix éclairé.</h2>
          <FaqAccordion items={TARIFS_FAQ} numbered={false} className="mt-8" />
        </div>

        <div className="rounded-3xl bg-gradient-to-br from-navy via-[#1f2456] to-[#5b1c45] p-8 text-white shadow-2xl shadow-navy/20 sm:p-10">
          <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-brand-tint">Une question ?</p>
          <h3 className="mt-3 text-3xl font-extrabold tracking-tight">Trouvons votre formule.</h3>
          <p className="mt-4 text-[15px] leading-relaxed text-white/75">
            Indiquez votre appareil, la durée souhaitée et le nombre de connexions simultanées. Notre support vous aide
            à confirmer votre choix.
          </p>
          <Link
            href="/contact"
            className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-promo px-5 py-4 text-base font-semibold text-white transition-colors hover:bg-promo-strong"
          >
            Parler au support
            <ArrowUpRight className="size-5" aria-hidden="true" />
          </Link>
          <Link
            href="/legal/cgv"
            className="mt-4 inline-flex items-center gap-1.5 text-sm text-white/70 underline-offset-4 transition-colors hover:text-white hover:underline"
          >
            Consulter les conditions de vente
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </Container>
    </section>
  )
}
