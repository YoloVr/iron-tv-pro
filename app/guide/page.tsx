import type { Metadata } from 'next'
import { GuideBody } from '@/components/guide/guide-body'
import { GuideHero } from '@/components/guide/guide-hero'

export const metadata: Metadata = {
  title: 'Guide',
  description:
    'Le guide Iron TV : préparer votre appareil, choisir entre Iron TV Pro et Iron TV Max, installer l’APK, vous connecter et résoudre les problèmes courants.',
}

export default function GuidePage() {
  return (
    <>
      <GuideHero />
      <GuideBody />
    </>
  )
}
