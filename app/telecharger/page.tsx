import type { Metadata } from 'next'
import { AppCards } from '@/components/telecharger/app-cards'
import { Compatibility, DownloadFaq, HelpBand, InstallationSteps } from '@/components/telecharger/sections'
import { TelechargerHero } from '@/components/telecharger/telecharger-hero'

export const metadata: Metadata = {
  title: 'Iron TV Pro APK & Iron TV Max APK : Télécharger',
  description:
    'Téléchargez l’application Iron TV Pro ou Iron TV Max pour Android : TV Android, mobile, tablette, box Android et Fire TV Stick. Installation guidée en 3 étapes.',
}

export default function TelechargerPage() {
  return (
    <>
      <TelechargerHero />
      <AppCards />
      <Compatibility />
      <InstallationSteps />
      <DownloadFaq />
      <HelpBand />
    </>
  )
}
