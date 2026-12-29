import Link from 'next/link'
import { ArrowRight, ArrowUpRight, CheckCircle2, List, Smartphone, Tv } from 'lucide-react'
import { Container } from '@/components/container'
import { FaqAccordion } from '@/components/faq-accordion'
import { SectionHeading } from '@/components/section-heading'
import { COMPATIBILITY, DOWNLOAD_STEPS, TELECHARGER_FAQ } from '@/lib/content'

const COMPAT_ICONS = { tv: Tv, phone: Smartphone, list: List }

const DOWNLOAD_GUIDES = [
  {
    href: '/blog/installer-iron-tv-fire-tv-stick',
    title: 'Installer Iron TV sur un Fire TV Stick',
    text: 'Fire OS ou Vega OS, applications inconnues et ouverture du fichier APK.',
  },
  {
    href: '/blog/installer-iron-tv-pro-android-tv',
    title: 'Installer Iron TV Pro sur une TV Android',
    text: 'Compatibilité du téléviseur, choix Pro ou Max et première chaîne lancée.',
  },
  {
    href: '/blog/connexion-iptv-4k',
    title: 'Quelle connexion pour la 4K et le sport ?',
    text: 'Débit nécessaire, Wi-Fi ou Ethernet et réglages pour éviter les coupures.',
  },
]

export function DownloadGuides() {
  return (
    <section className="bg-muted/70 py-16 sm:py-24">
      <Container>
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-brand">Pour aller plus loin</p>
            <h2 className="mt-3 text-balance text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Guides d’installation par appareil
            </h2>
          </div>
          <Link
            href="/guide"
            className="inline-flex items-center gap-2 text-[15px] font-semibold text-brand underline-offset-4 hover:underline"
          >
            Guide d’installation complet
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {DOWNLOAD_GUIDES.map((guide) => (
            <li key={guide.href}>
              <Link
                href={guide.href}
                className="flex h-full flex-col rounded-2xl border border-border bg-white p-6 transition-colors hover:border-brand/40 hover:bg-brand-soft/50"
              >
                <span className="text-pretty text-[17px] font-bold leading-snug text-navy">{guide.title}</span>
                <span className="mt-2 flex-1 text-[14px] leading-relaxed text-muted-foreground">{guide.text}</span>
                <span className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-brand">
                  Lire l’article
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

export function Compatibility() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Compatibilité"
          title="Une application IPTV pour vos écrans Android"
          description="L’APK Iron TV s’installe sur Android TV, Google TV, mobile et tablette Android, box Android et Fire TV Stick sous Fire OS. Pour les autres systèmes, contactez le support."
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
            Installer l’APK Iron TV en 3 étapes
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
        <SectionHeading
          eyebrow="Questions fréquentes"
          title="Télécharger Iron TV : questions fréquentes"
          description="Appareils compatibles, installation de l’APK, version Pro ou Max : les réponses avant de télécharger."
        />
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
