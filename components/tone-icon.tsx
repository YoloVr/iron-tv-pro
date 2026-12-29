import {
  ArrowUpRight,
  CheckCircle2,
  CreditCard,
  Film,
  Globe,
  Headset,
  History,
  List,
  MessageCircle,
  PlayCircle,
  ShieldCheck,
  Smartphone,
  Tv,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import type { Tone } from '@/lib/content'
import { cn } from '@/lib/utils'

const ICONS: Record<string, LucideIcon> = {
  tv: Tv,
  film: Film,
  zap: Zap,
  shield: ShieldCheck,
  globe: Globe,
  history: History,
  headset: Headset,
  'check-circle': CheckCircle2,
  card: CreditCard,
  message: MessageCircle,
  play: PlayCircle,
  phone: Smartphone,
  list: List,
  arrow: ArrowUpRight,
}

const TONE_TILE: Record<Tone, string> = {
  brand: 'bg-brand-soft text-brand',
  promo: 'bg-promo-soft text-promo',
  warn: 'bg-warn-soft text-warn',
  success: 'bg-success-soft text-success-strong',
}

const TONE_DOT: Record<Tone, string> = {
  brand: 'bg-brand',
  promo: 'bg-promo',
  warn: 'bg-warn',
  success: 'bg-success',
}

export function ToneIcon({
  icon,
  tone,
  className,
  iconClassName,
}: {
  icon: string
  tone: Tone
  className?: string
  iconClassName?: string
}) {
  const Icon = ICONS[icon] ?? CheckCircle2
  return (
    <span className={cn('inline-flex size-12 items-center justify-center rounded-2xl', TONE_TILE[tone], className)}>
      <Icon className={cn('size-6', iconClassName)} aria-hidden="true" />
    </span>
  )
}

export function ToneDot({ tone, className }: { tone: Tone; className?: string }) {
  return <span className={cn('size-2 rounded-full', TONE_DOT[tone], className)} aria-hidden="true" />
}

export function toneText(tone: Tone) {
  return {
    brand: 'text-brand',
    promo: 'text-promo',
    warn: 'text-warn',
    success: 'text-success',
  }[tone]
}
