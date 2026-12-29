import type { Metadata } from 'next'
import { CheckoutFlow } from '@/components/checkout/checkout-flow'
import { resolvePlan } from '@/lib/plans'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Finaliser ma commande',
  description: 'Vérifiez votre formule Iron TV, renseignez vos coordonnées et envoyez votre commande sur WhatsApp.',
  path: '/finaliser-commande',
  noIndex: true,
})

export default async function FinaliserCommandePage({
  searchParams,
}: {
  searchParams: Promise<{ duree?: string | string[]; ecrans?: string | string[] }>
}) {
  const params = await searchParams
  const plan = resolvePlan(params.duree, params.ecrans)

  return <CheckoutFlow duration={plan.duration} screens={plan.screens} />
}
