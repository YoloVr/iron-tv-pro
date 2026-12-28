import { cn } from '@/lib/utils'

const BADGES = ['Visa', 'Mastercard', 'CB', 'Apple Pay', 'Google Pay', 'Klarna']

export function PaymentBadges({
  className,
  tone = 'light',
  compact = false,
}: {
  className?: string
  tone?: 'light' | 'dark'
  compact?: boolean
}) {
  const badges = compact ? BADGES.slice(0, 3) : BADGES
  return (
    <ul className={cn('flex flex-wrap items-center gap-2', className)} aria-label="Moyens de paiement acceptés">
      {badges.map((badge) => (
        <li
          key={badge}
          className={cn(
            'rounded-md border px-2 py-1 text-[10px] font-bold tracking-tight',
            tone === 'light' ? 'border-border bg-white text-navy' : 'border-white/10 bg-white/5 text-white/80',
          )}
        >
          {badge}
        </li>
      ))}
    </ul>
  )
}
