export type Duration = 3 | 6 | 12 | 24
export type Screens = 1 | 2 | 3 | 4

export const DURATIONS: Duration[] = [3, 6, 12, 24]
export const SCREENS: Screens[] = [1, 2, 3, 4]

export const PRICES: Record<Duration, Record<Screens, number>> = {
  3: { 1: 24.99, 2: 34.99, 3: 44.99, 4: 49.99 },
  6: { 1: 34.99, 2: 49.99, 3: 59.99, 4: 69.99 },
  12: { 1: 44.99, 2: 69.99, 3: 99.99, 4: 119.99 },
  24: { 1: 69.99, 2: 119.99, 3: 149.99, 4: 179.99 },
}

export const PLAN_FEATURES = [
  'Activation Instantanée',
  '15 000+ Chaînes',
  '80 000+ Films et Séries',
  '4K/FHD/HD',
  'Active Code',
  'Username / password',
  'Xtream Codes / M3U',
  'Compatibilité totale',
  'Mises à jour gratuites',
  'AntiFreeze 10.0',
  'TV en Replay',
  'Assistance 24/7',
] as const

export type HomeOffer = {
  duration: Duration
  price: number
  compareAt: number
  save: string
  badge?: string
  featured?: boolean
}

export const HOME_OFFERS: HomeOffer[] = [
  { duration: 3, price: 24.99, compareAt: 29.99, save: 'Économisez 17 %' },
  { duration: 6, price: 34.99, compareAt: 44.99, save: 'Économisez 22 %', badge: 'Le plus populaire', featured: true },
  { duration: 12, price: 44.99, compareAt: 69.99, save: 'Économisez 36 %', badge: 'Meilleure valeur' },
  { duration: 24, price: 69.99, compareAt: 139.99, save: 'Économisez 50 %' },
]

const euro = new Intl.NumberFormat('fr-FR', {
  style: 'currency',
  currency: 'EUR',
  minimumFractionDigits: 2,
})

const euroWhole = new Intl.NumberFormat('fr-FR', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0,
})

export function formatEuro(value: number) {
  const isRound = Number.isInteger(value)
  return (isRound ? euroWhole : euro).format(value)
}

export function perScreen(value: number, duration: Duration, screens: Screens) {
  return value / duration / screens
}

export function screensLabel(screens: Screens) {
  return `${screens} écran${screens > 1 ? 's' : ''}`
}

export function isDuration(value: unknown): value is Duration {
  return DURATIONS.includes(Number(value) as Duration)
}

export function isScreens(value: unknown): value is Screens {
  return SCREENS.includes(Number(value) as Screens)
}

export function planHref(duration: Duration, screens: Screens) {
  return `/finaliser-commande?duree=${duration}&ecrans=${screens}`
}

export function resolvePlan(durationParam?: string | string[], screensParam?: string | string[]) {
  const rawDuration = Array.isArray(durationParam) ? durationParam[0] : durationParam
  const rawScreens = Array.isArray(screensParam) ? screensParam[0] : screensParam
  const duration = isDuration(rawDuration) ? (Number(rawDuration) as Duration) : 3
  const screens = isScreens(rawScreens) ? (Number(rawScreens) as Screens) : 1

  return {
    duration,
    screens,
    price: PRICES[duration][screens],
    label: `Abonnement IRON TV ${duration} Mois`,
  }
}
