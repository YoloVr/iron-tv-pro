import { Check, Download } from 'lucide-react'
import { LogoMark } from '@/components/brand/logo'
import { Container } from '@/components/container'
import { APK_URLS } from '@/lib/content'
import { cn } from '@/lib/utils'

const APPS = [
  {
    name: 'Iron TV Pro',
    badge: 'Classique',
    intro: 'Une application claire et fluide pour profiter facilement de vos contenus.',
    points: ['Navigation simple et intuitive', 'Installation par fichier APK', 'Instructions d’installation fournies'],
    apk: APK_URLS.pro,
    premium: false,
  },
  {
    name: 'Iron TV Max',
    badge: 'Premium',
    intro: 'Une expérience premium conçue pour aller plus loin dans votre confort d’utilisation.',
    points: ['Expérience premium et immersive', 'Guide d’installation disponible', 'Support disponible pour vous accompagner'],
    apk: APK_URLS.max,
    premium: true,
  },
]

export function AppCards() {
  return (
    <section id="applications" className="scroll-mt-24 bg-muted/70 py-16 sm:py-24">
      <Container>
        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
          <div>
            <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-brand">Télécharger l’application IPTV</p>
            <h2 className="mt-3 text-balance text-3xl font-extrabold tracking-tight text-navy sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
              Iron TV Pro ou Iron TV Max :
              <br />
              laquelle télécharger ?
            </h2>
          </div>
          <p className="text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Les deux applications fonctionnent sous Android. Nos équipes vous orientent vers la version compatible avec
            votre équipement : TV Android, box, mobile ou Fire TV Stick.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {APPS.map((app) => (
            <article
              key={app.name}
              className={cn(
                'relative flex flex-col overflow-hidden rounded-3xl p-8 sm:p-10',
                app.premium
                  ? 'bg-gradient-to-br from-[#0b1020] via-[#22102e] to-[#4a1034] text-white shadow-2xl shadow-navy/30'
                  : 'border border-border bg-white text-navy card-shadow',
              )}
            >
              <div
                className={cn(
                  'absolute inset-x-0 top-0 h-1.5',
                  app.premium ? 'bg-promo' : 'bg-brand',
                )}
                aria-hidden="true"
              />

              <div className="flex items-start justify-between gap-4">
                {app.premium ? (
                  <span className="inline-flex items-center gap-2.5">
                    <LogoMark className="size-10" />
                    <span className="text-[17px] font-black italic uppercase leading-none tracking-tight">
                      <span className="block text-white">Iron</span>
                      <span className="block text-promo-light">TV Max</span>
                    </span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-2.5">
                    <LogoMark className="size-10" />
                    <span className="text-[17px] font-black italic uppercase leading-none tracking-tight">
                      <span className="block text-brand">Iron</span>
                      <span className="block text-navy">TV Pro</span>
                    </span>
                  </span>
                )}
                <span
                  className={cn(
                    'rounded-full px-3.5 py-1.5 text-[12px] font-semibold',
                    app.premium
                      ? 'border border-promo-light/40 text-promo-light'
                      : 'bg-brand-soft text-brand',
                  )}
                >
                  {app.badge}
                </span>
              </div>

              <h3 className="mt-8 text-3xl font-extrabold tracking-tight">{app.name}</h3>
              <p
                className={cn(
                  'mt-3 max-w-md text-pretty text-[15px] leading-relaxed',
                  app.premium ? 'text-white/70' : 'text-muted-foreground',
                )}
              >
                {app.intro}
              </p>

              <ul
                className={cn(
                  'mt-6 flex-1 space-y-3 border-t pt-6 text-[15px]',
                  app.premium ? 'border-white/10' : 'border-border',
                )}
              >
                {app.points.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <Check
                      className={cn('mt-0.5 size-4 shrink-0', app.premium ? 'text-promo' : 'text-brand')}
                      strokeWidth={3}
                      aria-hidden="true"
                    />
                    <span className={app.premium ? 'text-white/85' : 'text-slate-700'}>{point}</span>
                  </li>
                ))}
              </ul>

              <a
                href={app.apk}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  'mt-8 inline-flex items-center justify-center gap-2 rounded-xl px-5 py-4 text-[15px] font-semibold transition-colors',
                  app.premium ? 'bg-promo text-white hover:bg-promo-strong' : 'bg-brand text-white hover:bg-brand-strong',
                )}
              >
                Télécharger {app.name}
                <Download className="size-4" aria-hidden="true" />
              </a>
              <p
                className={cn(
                  'mt-3 text-center text-[12px]',
                  app.premium ? 'text-white/50' : 'text-muted-foreground',
                )}
              >
                Fichier APK · Android — téléchargement direct
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
