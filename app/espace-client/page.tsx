import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, KeyRound, MessageCircle, ShieldCheck } from 'lucide-react'
import { Container } from '@/components/container'
import { JsonLd } from '@/components/json-ld'
import { PageHeader } from '@/components/page-header'
import { WHATSAPP_DISPLAY, whatsappLink } from '@/lib/content'
import { breadcrumbSchema, graph, webPageSchema } from '@/lib/schema'
import { buildMetadata } from '@/lib/seo'

const TITLE = 'Espace client : accès, abonnement et support'
const DESCRIPTION =
  'Retrouvez vos accès Iron TV, les instructions d’installation et le support pour gérer votre abonnement.'

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: '/espace-client',
})

const BREADCRUMBS = [
  { name: 'Accueil', path: '/' },
  { name: 'Espace client', path: '/espace-client' },
]

const HELPS = [
  {
    icon: KeyRound,
    title: 'Vos accès',
    text: 'Les identifiants, codes d’activation ou liens Xtream sont transmis sur WhatsApp avec votre abonnement.',
  },
  {
    icon: ShieldCheck,
    title: 'Votre abonnement',
    text: 'Renouvellement, changement de version Pro ou Max, nombre d’écrans : le support confirme chaque modification.',
  },
  {
    icon: MessageCircle,
    title: 'Nous joindre',
    text: `Écrivez-nous sur WhatsApp au ${WHATSAPP_DISPLAY} : réponse en moins de 2 heures, 24h/24.`,
  },
]

export default function EspaceClientPage() {
  return (
    <>
      <JsonLd
        data={graph([
          webPageSchema({ path: '/espace-client', name: TITLE, description: DESCRIPTION, breadcrumb: '/espace-client' }),
          breadcrumbSchema(BREADCRUMBS),
        ])}
      />
      <PageHeader
        breadcrumbs={BREADCRUMBS}
        eyebrow="Espace client"
        title="Votre abonnement, simplement."
        description="Vos accès arrivent sur WhatsApp avec votre commande. Pour toute demande liée à votre compte, notre équipe est disponible 24h/24."
      />

      <section className="bg-muted/60 py-14 sm:py-20">
        <Container className="max-w-4xl">
          <ul className="grid gap-5 md:grid-cols-3">
            {HELPS.map(({ icon: Icon, title, text }) => (
              <li key={title} className="rounded-2xl border border-border bg-white p-6 card-shadow">
                <span className="flex size-11 items-center justify-center rounded-xl bg-brand-soft text-brand">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h2 className="mt-4 text-base font-bold text-navy">{title}</h2>
                <p className="mt-1.5 text-[15px] leading-relaxed text-muted-foreground">{text}</p>
              </li>
            ))}
          </ul>

          <div className="mt-8 rounded-3xl border border-border bg-white p-8 text-center card-shadow sm:p-10">
            <h2 className="text-2xl font-extrabold tracking-tight text-navy">Besoin d’aide sur votre compte ?</h2>
            <p className="mx-auto mt-3 max-w-xl text-pretty text-[15px] leading-relaxed text-muted-foreground">
              Indiquez votre adresse e-mail de commande, la version utilisée (Iron TV Pro ou Iron TV Max) et votre
              demande. Nous vous répondons avec les informations correspondant à votre abonnement.
            </p>
            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={whatsappLink('Bonjour, j’ai besoin d’aide pour mon espace client Iron TV.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-whatsapp px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-whatsapp-strong sm:w-auto"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                {WHATSAPP_DISPLAY}
              </a>
              <Link
                href="/guide"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-white px-6 py-3.5 text-[15px] font-semibold text-navy transition-colors hover:border-brand/40 sm:w-auto"
              >
                Guide d’installation
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
            <p className="mt-5 text-[13px] text-muted-foreground">
              Pas encore abonné ?{' '}
              <Link href="/tarifs" className="font-semibold text-brand underline underline-offset-4">
                Découvrir les formules
              </Link>
            </p>
          </div>
        </Container>
      </section>
    </>
  )
}
