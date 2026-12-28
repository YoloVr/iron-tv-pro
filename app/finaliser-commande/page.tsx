import type { Metadata } from 'next'
import { CheckoutFlow } from '@/components/checkout/checkout-flow'
import { resolvePlan } from '@/lib/plans'

export const metadata: Metadata = {
  title: 'Finaliser ma commande',
  description: 'Vérifiez votre formule Iron TV et renseignez vos coordonnées avant le paiement.',
  robots: { index: false },
}

export default async function FinaliserCommandePage({
  searchParams,
}: {
  searchParams: Promise<{ duree?: string | string[]; ecrans?: string | string[] }>
}) {
  const params = await searchParams
  const plan = resolvePlan(params.duree, params.ecrans)

  return <CheckoutFlow duration={plan.duration} screens={plan.screens} />
}
