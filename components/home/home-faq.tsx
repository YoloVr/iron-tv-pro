import Link from 'next/link'
import { Headset, MessageCircle } from 'lucide-react'
import { Container } from '@/components/container'
import { FaqAccordion } from '@/components/faq-accordion'
import { HOME_FAQ, whatsappLink } from '@/lib/content'

export function HomeFaq() {
  return (
    <section id="faq" className="scroll-mt-24 border-t border-border bg-white py-16 sm:py-24">
      <Container className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <div>
          <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-brand">FAQ</p>
          <h2 className="mt-3 text-balance text-3xl font-extrabold tracking-tight text-navy sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
            Des questions ?
            <br />
            On a les réponses.
          </h2>
          <p className="mt-4 max-w-sm text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Vous ne trouvez pas votre réponse ? Notre équipe est disponible 24h/24 sur WhatsApp.
          </p>

          <div className="mt-8 max-w-sm rounded-3xl border border-border bg-muted p-6">
            <div className="flex items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-xl bg-brand-soft text-brand">
                <Headset className="size-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[15px] font-bold text-navy">Support humain 24h/24</p>
                <p className="text-[13px] text-muted-foreground">Réponse en moins de 2 heures</p>
              </div>
            </div>
            <a
              href={whatsappLink('Bonjour, j’ai une question sur Iron TV.')}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-whatsapp px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-whatsapp-strong"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              Écrire sur WhatsApp
            </a>
            <Link
              href="/contact"
              className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-white px-5 py-3 text-sm font-semibold text-navy transition-colors hover:border-brand/30"
            >
              Page contact
            </Link>
          </div>
        </div>

        <FaqAccordion items={HOME_FAQ} />
      </Container>
    </section>
  )
}
