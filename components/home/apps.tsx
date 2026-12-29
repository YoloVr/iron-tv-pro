import { Check, Download } from 'lucide-react'
import { Logo } from '@/components/brand/logo'
import { Container } from '@/components/container'
import { SectionHeading } from '@/components/section-heading'
import { APK_URLS } from '@/lib/content'
import { cn } from '@/lib/utils'

const APPS = [
  {
    name: 'Iron TV Pro',
    badge: 'Version classique',
    description: 'Une application simple et intuitive pour retrouver vos contenus sur vos appareils compatibles.',
    points: ['Interface fluide et facile à utiliser', 'Compatible Android TV, mobile et Fire TV Stick'],
    apk: APK_URLS.pro,
    premium: false,
  },
  {
    name: 'Iron TV Max',
    badge: 'Premium',
    description: 'Une expérience premium pensée pour les utilisateurs qui veulent aller plus loin.',
    points: ['Expérience optimisée et immersive', 'Accompagnement prioritaire'],
    apk: APK_URLS.max,
    premium: true,
  },
]

export function Apps() {
  return (
    <section className="bg-muted/70 py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Applications"
          title="Télécharger Iron TV Pro APK ou Iron TV Max APK"
          description="Comparez les deux applications et choisissez celle qui correspond à vos appareils et à vos habitudes de streaming."
        />

        <div className="mx-auto mt-12 grid max-w-4xl gap-5 md:grid-cols-2">
          {APPS.map((app) => (
            <article
              key={app.name}
              className={cn(
                'relative flex flex-col overflow-hidden rounded-3xl p-8',
                app.premium ? 'bg-ink text-white card-shadow' : 'border border-border bg-white text-navy card-shadow',
              )}
            >
              {app.premium && (
                <div
                  className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-promo/30 blur-3xl"
                  aria-hidden="true"
                />
              )}

              <div className="relative flex items-start justify-between gap-3">
                {app.premium ? (
                  <span className="inline-flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2">
                    <span className="text-sm font-black italic uppercase tracking-tight text-promo-light">Iron TV Max</span>
                  </span>
                ) : (
                  <Logo />
                )}
                <span
                  className={cn(
                    'rounded-full px-3 py-1 text-[11px] font-semibold',
                    app.premium ? 'border border-promo-light/40 text-promo-light' : 'bg-brand-soft text-brand',
                  )}
                >
                  {app.badge}
                </span>
              </div>

              <h3 className="relative mt-7 text-2xl font-extrabold">{app.name}</h3>
              <p
                className={cn(
                  'relative mt-2 text-[15px] leading-relaxed',
                  app.premium ? 'text-white/70' : 'text-muted-foreground',
                )}
              >
                {app.description}
              </p>

              <ul className="relative mt-5 flex-1 space-y-2.5 text-[15px]">
                {app.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <Check
                      className={cn('mt-1 size-4 shrink-0', app.premium ? 'text-promo' : 'text-brand')}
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
                  'relative mt-7 inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-[15px] font-semibold transition-colors',
                  app.premium ? 'bg-promo text-white hover:bg-promo-strong' : 'bg-brand text-white hover:bg-brand-strong',
                )}
              >
                Télécharger {app.name}
                <Download className="size-4" aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
