import Link from 'next/link'
import { ChevronRight, Home } from 'lucide-react'
import { cn } from '@/lib/utils'

export type BreadcrumbItem = { name: string; path: string }

export function Breadcrumbs({
  items,
  variant = 'light',
  className,
}: {
  items: BreadcrumbItem[]
  variant?: 'light' | 'hero'
  className?: string
}) {
  const isHero = variant === 'hero'

  return (
    <nav aria-label="Fil d’Ariane" className={cn('mb-5', className)}>
      <ol
        className={cn(
          'flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[13px] leading-5',
          isHero ? 'text-white/70' : 'text-muted-foreground',
        )}
      >
        {items.map((item, index) => {
          const isLast = index === items.length - 1

          return (
            <li key={item.path} className="inline-flex items-center gap-1.5">
              {index > 0 && <ChevronRight className="size-3.5 shrink-0 opacity-60" aria-hidden="true" />}
              {isLast ? (
                <span aria-current="page" className={cn('font-semibold', isHero ? 'text-white' : 'text-navy')}>
                  {item.name}
                </span>
              ) : (
                <Link
                  href={item.path}
                  className={cn(
                    'inline-flex items-center gap-1.5 underline-offset-4 transition-colors',
                    isHero ? 'hover:text-white hover:underline' : 'hover:text-brand hover:underline',
                  )}
                >
                  {index === 0 && <Home className="size-3.5 shrink-0" aria-hidden="true" />}
                  {item.name}
                </Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
