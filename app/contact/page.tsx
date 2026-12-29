import type { Metadata } from 'next'
import Link from 'next/link'
import { BookOpen, Clock, Headset, MessageCircle } from 'lucide-react'
import { ContactForm } from '@/components/contact-form'
import { Container } from '@/components/container'
import { FaqAccordion } from '@/components/faq-accordion'
import { JsonLd } from '@/components/json-ld'
import { PageHeader } from '@/components/page-header'
import { CONTACT_FAQ, WHATSAPP_DISPLAY, whatsappLink } from '@/lib/content'
import { breadcrumbSchema, contactFaqSchema, graph, webPageSchema } from '@/lib/schema'
import { buildMetadata } from '@/lib/seo'

const TITLE = 'Contact & support WhatsApp 24h/24'
const DESCRIPTION =
  'Contactez l’équipe Iron TV Pro : support humain 24h/24, réponse en moins de 2 heures, aide au choix de la formule et à l’installation.'

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: '/contact',
  keywords: ['contact Iron TV', 'support Iron TV', 'whatsapp Iron TV Pro', 'aide installation IPTV'],
})

const BREADCRUMBS = [
  { name: 'Accueil', path: '/' },
  { name: 'Contact', path: '/contact' },
]

const CHANNELS = [
  {
    icon: Headset,
    title: 'Support humain 24h/24',
    text: 'Une équipe disponible 7 jours sur 7, uniquement sur WhatsApp.',
  },
  {
    icon: MessageCircle,
    title: 'Sur WhatsApp',
    text: WHATSAPP_DISPLAY,
    href: whatsappLink('Bonjour, j’ai une question sur Iron TV.'),
  },
  {
    icon: Clock,
    title: 'Délai de réponse',
    text: 'En moins de 2 heures en moyenne, jour et nuit.',
  },
]

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={graph([
          webPageSchema({
            path: '/contact',
            name: TITLE,
            description: DESCRIPTION,
            type: 'ContactPage',
            breadcrumb: '/contact',
          }),
          breadcrumbSchema(BREADCRUMBS),
          contactFaqSchema(),
        ])}
      />
      <PageHeader
        breadcrumbs={BREADCRUMBS}
        eyebrow="Contact"
        title="Parlons de votre abonnement."
        description="Une question sur une formule, une installation ou une commande ? Notre équipe répond en moins de 2 heures, 24h/24."
      >
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={whatsappLink('Bonjour, je souhaite un abonnement Iron TV.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-whatsapp px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-whatsapp-strong"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            Écrire sur WhatsApp
          </a>
          <Link
            href="/guide"
            className="inline-flex items-center gap-2 rounded-xl border border-white/35 px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-white/10"
          >
            <BookOpen className="size-4" aria-hidden="true" />
            Consulter le guide
          </Link>
        </div>
      </PageHeader>

      <section id="support" className="scroll-mt-24 bg-muted/60 py-14 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">Une équipe à votre écoute</h2>
            <p className="mt-3 text-pretty text-[15px] leading-relaxed text-muted-foreground sm:text-base">
              Plus votre message est précis, plus vite nous pourrons vous aider. Écrivez-nous sur WhatsApp au{' '}
              {WHATSAPP_DISPLAY} en indiquant l’appareil utilisé, la version Iron TV Pro ou Iron TV Max et le message
              exact affiché à l’écran.
            </p>

            <ul className="mt-8 space-y-4">
              {CHANNELS.map(({ icon: Icon, title, text, href }) => (
                <li key={title} className="flex items-start gap-4 rounded-2xl border border-border bg-white p-5 card-shadow">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-[15px] font-bold text-navy">{title}</span>
                    {href ? (
                      <a href={href} className="mt-0.5 block text-[15px] font-medium text-brand underline-offset-4 hover:underline">
                        {text}
                      </a>
                    ) : (
                      <span className="mt-0.5 block text-[15px] text-muted-foreground">{text}</span>
                    )}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-8 rounded-2xl border border-border bg-white p-6">
              <p className="flex items-center gap-2 text-[15px] font-bold text-navy">
                <MessageCircle className="size-4 text-brand" aria-hidden="true" />
                Statut du serveur
              </p>
              <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
                Le service est supervisé en continu avec un CDN mondial disponible 99,9 % du temps. Si vous rencontrez une
                difficulté, indiquez-la dans votre message : nous vous répondons avec un état précis de votre ligne.
              </p>
            </div>
          </div>

          <ContactForm />
        </Container>
      </section>

      <section
        id="faq"
        aria-labelledby="faq-contact"
        className="scroll-mt-24 border-t border-border bg-white py-14 sm:py-20"
      >
        <Container className="max-w-3xl">
          <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-brand">FAQ</p>
          <h2
            id="faq-contact"
            className="mt-3 text-balance text-2xl font-extrabold tracking-tight text-navy sm:text-3xl"
          >
            Questions fréquentes
          </h2>
          <p className="mt-3 text-pretty text-[15px] leading-relaxed text-muted-foreground sm:text-base">
            Les réponses aux questions les plus courantes avant de nous écrire. Vous ne trouvez pas la vôtre ? Le
            support reste disponible 24h/24 sur WhatsApp.
          </p>
          <FaqAccordion items={CONTACT_FAQ} numbered={false} className="mt-8" />
        </Container>
      </section>
    </>
  )
}
