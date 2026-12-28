import Link from 'next/link'
import { ArrowRight, CheckCircle2, List, Smartphone, Tv } from 'lucide-react'
import { Container } from '@/components/container'
import { FaqAccordion } from '@/components/faq-accordion'
import { SectionHeading } from '@/components/section-heading'
import { COMPATIBILITY, DOWNLOAD_STEPS, TELECHARGER_FAQ } from '@/lib/content'

const COMPAT_ICONS = { tv: Tv, phone: Smartphone, list: List }

export function Compatibility() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Compatibilité"
          title="Une application pour vos écrans"
          description="Les fichiers APK sont destinés aux appareils Android. Pour les autres systèmes, contactez le support."
        />
        <ul className="mt-12 grid gap-8 md:grid-cols-3">
          {COMPATIBILITY.map((item) => {
            const Icon = COMPAT_ICONS[item.icon as keyof typeof COMPAT_ICONS] ?? Tv
            return (
              <li key={item.title} className="border-l-2 border-brand pl-6">
                <Icon className="size-6 text-brand" aria-hidden="true" />
                <h3 className="mt-4 text-lg font-bold text-navy">{item.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{item.text}</p>
              </li>
            )
          })}
        </ul>
      </Container>
    </section>
  )
}

export function InstallationSteps() {
  return (
    <section className="bg-navy py-16 text-white sm:py-24">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-brand-tint">Installation</p>
          <h2 className="mt-3 text-balance text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[42px]">
            Votre application en 3 étapes
          </h2>
        </div>
        <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {DOWNLOAD_STEPS.map((step) => (
            <li key={step.n} className="border-t border-white/15 pt-6">
              <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-brand-tint">{step.n}</p>
              <h3 className="mt-3 text-xl font-bold">{step.title}</h3>
              <p className="mt-2 text-pretty text-[15px] leading-relaxed text-white/70">{step.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}

export function DownloadFaq() {
  return (
    <section className="bg-muted/70 py-16 sm:py-24">
      <Container>
        <SectionHeading eyebrow="Questions fréquentes" title="Tout savoir avant le téléchargement" />
        <div className="mx-auto mt-10 max-w-3xl">
          <FaqAccordion items={TELECHARGER_FAQ} />
        </div>
      </Container>
    </section>
  )
}

export function HelpBand() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <Container>
        <div className="rounded-3xl border border-border bg-muted/70 p-8 text-center sm:p-12">
          <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-brand">Un coup de main ?</p>
          <h2 className="mx-auto mt-3 max-w-2xl text-balance text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
            Besoin d’aide pour installer l’application ?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-pretty text-[15px] leading-relaxed text-muted-foreground sm:text-base">
            Consultez le guide ou contactez notre équipe pour être accompagné.
          </p>
          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/guide"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-brand-strong sm:w-auto"
            >
              Consulter le guide
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-white px-6 py-3.5 text-[15px] font-semibold text-navy transition-colors hover:border-brand/40 sm:w-auto"
            >
              <CheckCircle2 className="size-4 text-brand" aria-hidden="true" />
              Contacter le support
            </Link>
          </div>
        </div>
      </Container>
    </section>
  )
}
