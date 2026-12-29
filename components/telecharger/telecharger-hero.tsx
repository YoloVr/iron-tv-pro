import Link from 'next/link'
import { ArrowDownRight, Play } from 'lucide-react'
import { LogoMark } from '@/components/brand/logo'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { Container } from '@/components/container'

const POSTERS = [
  'from-[#1b5cbe] via-[#3b3fa8] to-[#5b1c45]',
  'from-[#d81b60] via-[#7a1e5a] to-[#1d1f4a]',
  'from-[#0e4a8f] via-[#14315f] to-[#07142e]',
  'from-[#7a3a12] via-[#5b1c45] to-[#1d1f4a]',
  'from-[#0f7a52] via-[#0d4f6b] to-[#07142e]',
]

const TABS = ['Direct', 'Cinéma', 'Séries']

export function TelechargerHero() {
  return (
    <section className="hero-mesh overflow-hidden text-white">
      <Container className="grid gap-14 py-16 sm:py-20 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:py-24">
        <div>
          <Breadcrumbs
            variant="hero"
            items={[
              { name: 'Accueil', path: '/' },
              { name: 'Télécharger', path: '/telecharger' },
            ]}
          />
          <p className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.16em] text-brand-tint">
            <span className="size-1.5 rounded-full bg-promo" aria-hidden="true" />
            Application IPTV Android · Fichier APK
          </p>
          <h1 className="mt-4 text-balance text-4xl font-extrabold leading-[1.04] tracking-tight sm:text-5xl lg:text-[64px]">
            Télécharger
            <br />
            <span className="text-brand-tint">Iron TV Pro ou Max.</span>
          </h1>
          <p className="mt-6 max-w-lg text-pretty text-lg leading-relaxed text-white/75">
            Téléchargez l’application IPTV Iron TV Pro ou Iron TV Max au format APK pour Android TV, Google TV, box
            Android, mobile, tablette et Fire TV Stick. Choisissez votre version, installez en quelques minutes.
          </p>
          <Link
            href="#applications"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-[15px] font-semibold text-navy transition-colors hover:bg-brand-soft"
          >
            Choisir mon application
            <ArrowDownRight className="size-5" aria-hidden="true" />
          </Link>
          <p className="mt-6 text-[13px] text-white/55">APK Android · Installation guidée · Support disponible</p>
        </div>

        <div className="relative mx-auto w-full max-w-xl">
          <div className="relative">
            <div className="rounded-3xl border border-white/15 bg-white/[0.07] p-3 shadow-2xl backdrop-blur">
              <div className="rounded-2xl bg-gradient-to-br from-[#171233] via-[#241236] to-[#3d0f2c] p-7 sm:p-9">
                <div className="hidden items-center justify-between gap-3 sm:flex">
                  <span className="flex items-center gap-2">
                    <LogoMark className="size-6" />
                    <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/70">Iron TV</span>
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/40">
                    Votre espace divertissement
                  </span>
                </div>

                <div className="mt-8 flex items-center gap-4">
                  <span
                    className="flex size-14 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10"
                    aria-hidden="true"
                  >
                    <Play className="ml-0.5 size-6 fill-white text-white" />
                  </span>
                  <p className="text-xl font-extrabold leading-tight sm:text-2xl">
                    Place à votre
                    <br />
                    <span className="text-brand-tint">prochaine expérience.</span>
                  </p>
                </div>

                <div className="mt-7 grid grid-cols-3 gap-2.5">
                  {TABS.map((tab, index) => (
                    <span
                      key={tab}
                      className={`rounded-xl border px-3 py-3 text-center text-[11px] font-bold uppercase tracking-[0.12em] ${
                        index === 1
                          ? 'border-promo/50 bg-promo/25 text-white'
                          : 'border-white/10 bg-white/[0.06] text-white/80'
                      }`}
                    >
                      {tab}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex gap-2.5" aria-hidden="true">
                  {POSTERS.map((gradient, index) => (
                    <span
                      key={gradient}
                      className={`h-16 flex-1 rounded-lg bg-gradient-to-br ${gradient} ${
                        index === 4 ? 'hidden sm:block' : ''
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="absolute -top-5 left-0 flex items-center gap-3 rounded-2xl border border-border bg-white p-3.5 pr-5 text-navy shadow-2xl sm:-left-6">
              <LogoMark className="size-8" />
              <span>
                <span className="block text-[13px] font-extrabold uppercase tracking-tight">Iron TV Pro</span>
                <span className="block text-[11px] text-muted-foreground">La version classique</span>
              </span>
            </div>

            <div className="absolute -bottom-6 right-0 flex items-center gap-3 rounded-2xl border border-white/15 bg-ink/95 p-3.5 pr-5 text-white shadow-2xl sm:-right-5">
              <LogoMark className="size-8" />
              <span>
                <span className="block text-[13px] font-extrabold uppercase tracking-tight text-promo-light">
                  Iron TV Max
                </span>
                <span className="block text-[11px] text-white/60">L’expérience premium</span>
              </span>
            </div>
          </div>
          <p className="mt-10 text-center text-[12px] text-white/40">Illustration de l’univers Iron TV</p>
        </div>
      </Container>
    </section>
  )
}
