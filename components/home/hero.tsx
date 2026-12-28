import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Globe, Film, Lock, Monitor, PlayCircle, Star, Tv, Zap } from 'lucide-react'
import { Container } from '@/components/container'

const PILL_ICONS = { tv: Tv, film: Film, zap: Zap, globe: Globe }

const PILLS = [
  { icon: 'tv', label: '15 000+ chaînes' },
  { icon: 'film', label: '80 000+ VOD' },
  { icon: 'zap', label: '4K Ultra HD' },
  { icon: 'globe', label: '150+ pays' },
] as const

const AVATARS = [
  { initial: 'K', className: 'bg-brand' },
  { initial: 'S', className: 'bg-promo' },
  { initial: 'D', className: 'bg-navy' },
  { initial: 'M', className: 'bg-warn' },
  { initial: 'R', className: 'bg-success' },
]

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-white pb-8 pt-12 sm:pt-16">
      <Container className="text-center">
        <p className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-navy shadow-sm">
          <span className="size-1.5 rounded-full bg-promo" aria-hidden="true" />
          Votre divertissement · Disponible maintenant
        </p>

        <h1 className="mx-auto mt-6 max-w-5xl text-balance text-[40px] font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-[76px]">
          <span className="block text-brand">Abonnement Iron TV Pro</span>
          <span className="block text-navy">
            et Iron TV Max,{' '}
            <span className="border-b-[5px] border-brand pb-0.5 sm:border-b-[6px]">partout.</span>
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-slate-600 sm:text-xl">
          <strong className="font-semibold text-navy">Abonnement Iron TV Pro</strong> : choisissez la version adaptée à
          vos écrans et profitez d’une installation guidée sur votre appareil.
        </p>

        <ul className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
          {PILLS.map((pill) => {
            const Icon = PILL_ICONS[pill.icon]
            return (
              <li
                key={pill.label}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-muted px-4 py-2 text-sm font-medium text-navy"
              >
                <Icon className="size-4 text-brand" aria-hidden="true" />
                {pill.label}
              </li>
            )
          })}
        </ul>

        <div className="mt-7">
          <Link
            href="/tarifs"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-7 py-4 text-base font-semibold text-white shadow-lg shadow-brand/20 transition-colors hover:bg-brand-strong"
          >
            Commencer avec votre abonnement
            <ArrowRight className="size-5" aria-hidden="true" />
          </Link>
          <p className="mt-3 flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <Lock className="size-3.5" aria-hidden="true" />
            Activation instantanée · Sans engagement · Commande sur WhatsApp
          </p>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-sm">
          <span className="flex -space-x-2" aria-hidden="true">
            {AVATARS.map((avatar) => (
              <span
                key={avatar.initial}
                className={`flex size-8 items-center justify-center rounded-full text-[11px] font-bold text-white ring-2 ring-white ${avatar.className}`}
              >
                {avatar.initial}
              </span>
            ))}
          </span>
          <span className="flex text-warn" aria-hidden="true">
            {Array.from({ length: 5 }).map((_, index) => (
              <Star key={index} className="size-4 fill-current" />
            ))}
          </span>
          <span className="font-bold text-navy">4,9/5</span>
          <span className="text-muted-foreground">· +12 000 abonnés satisfaits</span>
        </div>
      </Container>

      <Container className="relative mt-12">
        <div className="relative mx-auto max-w-5xl">
          <Image
            src="/images/hero-devices.webp"
            alt="Un téléviseur, un ordinateur portable, un smartphone et une tablette affichant l’interface de streaming Iron TV"
            width={1248}
            height={832}
            priority
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="h-auto w-full"
          />

          <div className="absolute right-0 top-[18%] hidden items-center gap-3 rounded-2xl border border-border bg-white/95 p-4 shadow-xl backdrop-blur lg:flex">
            <span className="flex size-11 items-center justify-center rounded-xl bg-brand-soft text-brand">
              <PlayCircle className="size-6" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-sm font-bold text-navy">Qualité 4K UHD</span>
              <span className="block text-[13px] text-muted-foreground">Une image nette et fluide</span>
            </span>
          </div>

          <div className="absolute left-0 top-[44%] hidden items-center gap-3 rounded-2xl border border-border bg-white/95 p-4 shadow-xl backdrop-blur lg:flex">
            <span className="flex size-11 items-center justify-center rounded-xl bg-brand-soft text-brand">
              <Monitor className="size-6" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-sm font-bold text-navy">Sur tous vos écrans</span>
              <span className="block text-[13px] text-muted-foreground">TV, mobile et ordinateur</span>
            </span>
          </div>
        </div>
      </Container>
    </section>
  )
}
