import { Container } from '@/components/container'
import { SectionHeading } from '@/components/section-heading'
import { ToneIcon } from '@/components/tone-icon'
import { HOME_STEPS } from '@/lib/content'
import { cn } from '@/lib/utils'

const TILE_BG = {
  brand: 'bg-brand',
  promo: 'bg-promo',
  warn: 'bg-warn',
  success: 'bg-success',
} as const

export function Steps() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Simple et rapide"
          title="Comment ça marche"
          description="Activez votre application en trois étapes et commencez à regarder en moins de 5 minutes."
        />

        <ol className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          <div
            className="absolute left-[16%] right-[16%] top-7 hidden h-px bg-gradient-to-r from-brand via-promo to-success md:block"
            aria-hidden="true"
          />
          {HOME_STEPS.map((step) => (
            <li key={step.n} className="relative text-center">
              <div className="relative inline-flex">
                <ToneIcon
                  icon={step.icon}
                  tone={step.tone}
                  className={cn('size-14 rounded-2xl text-white shadow-lg', TILE_BG[step.tone])}
                  iconClassName="size-7 text-white"
                />
                <span className="absolute -right-2.5 -top-2.5 flex size-6 items-center justify-center rounded-full border border-border bg-white text-[11px] font-bold text-navy shadow-sm">
                  {step.n}
                </span>
              </div>
              <h3 className="mt-6 text-lg font-bold text-navy">{step.title}</h3>
              <p className="mx-auto mt-2 max-w-xs text-pretty text-[15px] leading-relaxed text-muted-foreground">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
