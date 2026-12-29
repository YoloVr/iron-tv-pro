import { BadgeCheck, Star } from 'lucide-react'
import { Container } from '@/components/container'
import { TESTIMONIALS, type Tone } from '@/lib/content'
import { cn } from '@/lib/utils'

const TAG_STYLE: Record<Tone, string> = {
  brand: 'bg-brand-soft text-brand',
  promo: 'bg-promo-soft text-promo-strong',
  warn: 'bg-warn-soft text-warn-strong',
  success: 'bg-success-soft text-success-strong',
}

const AVATAR_BG: Record<Tone, string> = {
  brand: 'bg-brand',
  promo: 'bg-promo',
  warn: 'bg-warn',
  success: 'bg-success',
}

function RatingStars() {
  return (
    <span className="flex text-warn" role="img" aria-label="Note de 5 sur 5">
      {Array.from({ length: 5 }).map((_, index) => (
        <Star key={index} className="size-4 fill-current" aria-hidden="true" />
      ))}
    </span>
  )
}

export function Testimonials() {
  return (
    <section className="border-y border-border bg-muted/70 py-16 sm:py-24">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-brand">Avis clients vérifiés</p>
          <h2 className="mt-3 text-balance text-3xl font-extrabold tracking-tight text-navy sm:text-4xl lg:text-[42px]">
            Ils partagent leur expérience
          </h2>
          <p className="mt-4 flex flex-wrap items-center justify-center gap-2 text-base text-muted-foreground">
            <RatingStars />
            <span className="font-bold text-navy">4,9 / 5</span>
            <span>basé sur +2 400 avis</span>
          </p>
        </div>

        <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((review) => (
            <li
              key={review.name}
              className="flex flex-col rounded-2xl border border-border bg-white p-7 card-shadow"
            >
              <div className="flex items-center justify-between gap-3">
                <RatingStars />
                <span
                  className={cn(
                    'rounded-full px-3 py-1 text-[11px] font-semibold',
                    TAG_STYLE[review.tone],
                  )}
                >
                  {review.tag}
                </span>
              </div>

              <figure className="mt-4 flex flex-1 flex-col">
                <blockquote className="flex-1 text-pretty text-[15px] leading-relaxed text-slate-700">
                  <p>« {review.quote} »</p>
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                  <span
                    className={cn(
                      'flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white',
                      AVATAR_BG[review.tone],
                    )}
                    aria-hidden="true"
                  >
                    {review.initial}
                  </span>
                  <span>
                    <span className="flex items-center gap-1.5 text-[15px] font-bold text-navy">
                      {review.name}
                      <BadgeCheck className="size-4 text-brand" aria-hidden="true" />
                      <span className="sr-only">Avis vérifié</span>
                    </span>
                    <span className="block text-[13px] text-muted-foreground">{review.meta}</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
