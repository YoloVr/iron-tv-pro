import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, KeyRound, Mail, ShieldCheck } from 'lucide-react'
import { Container } from '@/components/container'
import { PageHeader } from '@/components/page-header'
import { CONTACT_EMAIL } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Espace client',
  description: 'Retrouvez vos accès Iron TV, les instructions d’installation et le support pour gérer votre abonnement.',
}

const HELPS = [
  {
    icon: KeyRound,
    title: 'Vos accès',
    text: 'Les identifiants, codes d’activation ou liens Xtream sont transmis par e-mail avec votre abonnement.',
  },
  {
    icon: ShieldCheck,
    title: 'Votre abonnement',
    text: 'Renouvellement, changement de version Pro ou Max, nombre d’écrans : le support confirme chaque modification.',
  },
  {
    icon: Mail,
    title: 'Nous joindre',
    text: 'Écrivez à sales@irontv.fr : réponse en moins de 2 heures, 24h/24.',
  },
]

export default function EspaceClientPage() {
  return (
    <>
      <PageHeader
        eyebrow="Espace client"
        title="Votre abonnement, simplement."
        description="Vos accès arrivent par e-mail avec votre commande. Pour toute demande liée à votre compte, notre équipe est disponible 24h/24."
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
                href={`mailto:${CONTACT_EMAIL}?subject=Mon%20espace%20client%20Iron%20TV`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-brand-strong sm:w-auto"
              >
                <Mail className="size-4" aria-hidden="true" />
                {CONTACT_EMAIL}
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
