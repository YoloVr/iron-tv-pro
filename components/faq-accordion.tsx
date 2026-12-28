'use client'

import { useId, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import type { FaqItem } from '@/lib/content'
import { cn } from '@/lib/utils'

export function FaqAccordion({
  items,
  numbered = true,
  defaultOpen = -1,
  className,
}: {
  items: FaqItem[]
  numbered?: boolean
  defaultOpen?: number
  className?: string
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpen >= 0 ? defaultOpen : null)
  const baseId = useId()

  return (
    <div className={cn('space-y-3', className)}>
      {items.map((item, index) => {
        const isOpen = openIndex === index
        const triggerId = `${baseId}-trigger-${index}`
        const panelId = `${baseId}-panel-${index}`

        return (
          <div
            key={item.question}
            className={cn(
              'rounded-2xl border bg-card transition-colors',
              isOpen ? 'border-brand/30 card-shadow' : 'border-border hover:border-brand/25',
            )}
          >
            <h3>
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex w-full items-center gap-4 rounded-2xl px-5 py-5 text-left sm:px-6"
              >
                {numbered && (
                  <span className="w-6 shrink-0 text-sm font-medium tabular-nums text-muted-foreground">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                )}
                <span className="flex-1 text-pretty text-[15px] font-semibold text-navy sm:text-base">
                  {item.question}
                </span>
                <ChevronDown
                  className={cn('size-5 shrink-0 text-brand transition-transform duration-200', isOpen && 'rotate-180')}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              hidden={!isOpen}
              className="px-5 pb-5 sm:px-6"
            >
              <p className="text-pretty text-[15px] leading-relaxed text-muted-foreground sm:pl-10">{item.answer}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
