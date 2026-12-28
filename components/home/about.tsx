import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Logo } from '@/components/brand/logo'
import { Container } from '@/components/container'

export function About() {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div
        className="pointer-events-none absolute -right-32 top-1/2 size-[520px] -translate-y-1/2 rounded-full bg-brand/30 blur-3xl"
        aria-hidden="true"
      />
      <Container className="relative grid gap-12 py-16 sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-brand-tint">À propos d’Iron TV</p>
          <h2 className="mt-3 text-balance text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[46px] lg:leading-[1.1]">
            Votre divertissement.
            <br />
            Simplement.
          </h2>
          <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-white/75">
            Une expérience fluide pour regarder vos contenus sur tous vos écrans, avec un accompagnement humain quand
            vous en avez besoin.
          </p>
          <Link
            href="/guide"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-base font-semibold text-navy transition-colors hover:bg-brand-soft"
          >
            Découvrir Iron TV
            <ArrowRight className="size-5" aria-hidden="true" />
          </Link>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-8 backdrop-blur">
          <Logo inverted />
          <p className="mt-8 text-lg font-bold">Une expérience qui s’adapte à vous.</p>
          <p className="mt-2 text-[15px] leading-relaxed text-white/70">
            Navigation intuitive, qualité d’image et support disponible 24h/24.
          </p>
        </div>
      </Container>
    </section>
  )
}
