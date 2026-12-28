import { cn } from '@/lib/utils'

const PETAL_COLORS = ['#22a447', '#e07a1f', '#d81b60', '#1b5cbe', '#0d2552']

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={cn('size-9 shrink-0', className)}>
      <g transform="translate(20 22)">
        {PETAL_COLORS.map((color, index) => {
          const angle = -70 + index * 35
          return (
            <ellipse
              key={color}
              cx="0"
              cy="-11"
              rx="3.1"
              ry="11"
              fill={color}
              transform={`rotate(${angle})`}
              opacity={index === 4 ? 0.9 : 1}
            />
          )
        })}
        <circle cx="0" cy="0" r="2.4" fill="#0d2552" />
      </g>
    </svg>
  )
}

export function Logo({ inverted = false, className }: { inverted?: boolean; className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2', className)}>
      <LogoMark />
      <span className="flex flex-col text-left font-black italic leading-[0.92] tracking-tight">
        <span className={cn('text-lg', inverted ? 'text-white' : 'text-brand')}>IRON</span>
        <span className={cn('text-[13px]', inverted ? 'text-brand-tint' : 'text-navy')}>TV PRO</span>
      </span>
    </span>
  )
}
