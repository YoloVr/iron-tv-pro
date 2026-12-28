import { Container } from '@/components/container'
import { SectionHeading } from '@/components/section-heading'
import { ToneDot, ToneIcon, toneText } from '@/components/tone-icon'
import { STATS } from '@/lib/content'

export function Stats() {
  return (
    <section className="bg-white pb-20 pt-6 sm:pb-24">
      <Container>
        <SectionHeading eyebrow="Notre service en chiffres" title="Une expérience sans compromis" />

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {STATS.map((stat) => (
            <li
              key={stat.label}
              className="relative rounded-2xl border border-border bg-white p-7 card-shadow"
            >
              <div className="flex items-start justify-between">
                <ToneIcon icon={stat.icon} tone={stat.tone} />
                <ToneDot tone={stat.tone} className="mt-2" />
              </div>
              <p className={`mt-6 text-[38px] font-extrabold leading-none tracking-tight ${toneText(stat.tone)}`}>
                {stat.value}
              </p>
              <p className="mt-3 text-base font-bold text-navy">{stat.label}</p>
              <p className="mt-1 text-sm text-muted-foreground">{stat.note}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
