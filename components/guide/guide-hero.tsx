import Link from 'next/link'
import { ArrowDownRight, ArrowDown, ArrowRight, Check, Play } from 'lucide-react'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { Container } from '@/components/container'

const JOURNEY = [
  {
    n: '01',
    title: 'Préparer',
    text: 'Vérifier l’appareil et vos accès',
    icon: 'check',
    iconClass: 'text-success',
  },
  {
    n: '02',
    title: 'Installer',
    text: 'Télécharger la bonne version',
    icon: 'download',
    iconClass: 'text-brand-tint',
  },
  {
    n: '03',
    title: 'Profiter',
    text: 'Se connecter et lancer la lecture',
    icon: 'play',
    iconClass: 'text-promo',
  },
]

export function GuideHero() {
  return (
    <section className="hero-mesh text-white">
      <Container className="grid gap-12 py-16 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-24">
        <div>
          <Breadcrumbs
            variant="hero"
            items={[
              { name: 'Accueil', path: '/' },
              { name: 'Guide', path: '/guide' },
            ]}
          />
          <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-brand-tint">Guide d’installation</p>
          <h1 className="mt-4 text-balance text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            Installer
            <br />
            Iron TV
            <br />
            <span className="text-brand-tint">pas à pas.</span>
          </h1>
          <p className="mt-6 max-w-lg text-pretty text-lg leading-relaxed text-white/75">
            Le guide complet pour installer l’APK Iron TV Pro ou Iron TV Max sur Android TV, mobile, tablette ou Fire TV
            Stick, puis résoudre les difficultés courantes.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Link
              href="#installation"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-[15px] font-semibold text-navy transition-colors hover:bg-brand-soft"
            >
              Installer mon application
              <ArrowDownRight className="size-5" aria-hidden="true" />
            </Link>
            <Link
              href="#depannage"
              className="inline-flex items-center gap-2 text-[15px] font-semibold text-white/90 underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              Résoudre un problème
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-8 backdrop-blur">
          <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-brand-tint">Votre parcours</p>
          <ol className="mt-4 divide-y divide-white/10">
            {JOURNEY.map((step) => (
              <li key={step.n} className="flex items-center gap-4 py-5">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-[13px] font-bold text-brand-tint">
                  {step.n}
                </span>
                <span className="flex-1">
                  <span className="block text-[15px] font-bold">{step.title}</span>
                  <span className="block text-[13px] text-white/60">{step.text}</span>
                </span>
                {step.icon === 'check' && <Check className={`size-5 ${step.iconClass}`} aria-hidden="true" />}
                {step.icon === 'download' && <ArrowDown className={`size-5 ${step.iconClass}`} aria-hidden="true" />}
                {step.icon === 'play' && (
                  <Play className={`size-5 fill-current ${step.iconClass}`} aria-hidden="true" />
                )}
              </li>
            ))}
          </ol>
          <p className="mt-2 border-t border-white/10 pt-5 text-[13px] text-white/55">
            Choisissez le parcours adapté à votre appareil.
          </p>
        </div>
      </Container>
    </section>
  )
}
