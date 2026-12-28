'use client'

import { useId, useState } from 'react'
import { ArrowUpRight, List, Minus, Plus, Smartphone, Tv } from 'lucide-react'
import { GUIDE_INSTALL } from '@/lib/content'
import { cn } from '@/lib/utils'

const ICONS = { phone: Smartphone, tv: Tv, list: List, arrow: ArrowUpRight }

export function InstallAccordion() {
  const [openId, setOpenId] = useState<string | null>(GUIDE_INSTALL[0]?.id ?? null)
  const baseId = useId()

  return (
    <div className="mt-8 space-y-4">
      {GUIDE_INSTALL.map((panel) => {
        const isOpen = openId === panel.id
        const Icon = ICONS[panel.icon as keyof typeof ICONS] ?? Tv
        const triggerId = `${baseId}-trigger-${panel.id}`
        const contentId = `${baseId}-content-${panel.id}`

        return (
          <div
            key={panel.id}
            className={cn(
              'overflow-hidden rounded-2xl border transition-colors',
              isOpen ? 'border-brand/30 bg-white card-shadow' : 'border-border bg-muted/60',
            )}
          >
            <h3>
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={contentId}
                onClick={() => setOpenId(isOpen ? null : panel.id)}
                className="flex w-full items-center gap-4 px-5 py-5 text-left"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-border bg-brand-soft text-brand">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="flex-1">
                  <span className="block text-[15px] font-bold text-navy sm:text-base">{panel.title}</span>
                  <span className="block text-[13px] text-muted-foreground">{panel.subtitle}</span>
                </span>
                {isOpen ? (
                  <Minus className="size-5 shrink-0 text-brand" aria-hidden="true" />
                ) : (
                  <Plus className="size-5 shrink-0 text-brand" aria-hidden="true" />
                )}
              </button>
            </h3>

            <div id={contentId} role="region" aria-labelledby={triggerId} hidden={!isOpen}>
              <div className="border-t border-border px-5 py-6 sm:px-6">
                <ol className="space-y-4">
                  {panel.steps.map((step, index) => (
                    <li key={step.title} className="flex gap-3 text-[15px] leading-relaxed text-muted-foreground">
                      <span className="w-5 shrink-0 text-right text-[13px] font-semibold tabular-nums text-muted-foreground/80">
                        {index + 1}.
                      </span>
                      <p>
                        <strong className="font-semibold text-navy">{step.title}</strong> {step.text}
                      </p>
                    </li>
                  ))}
                </ol>
                {panel.note && (
                  <p className="mt-6 rounded-xl bg-muted px-5 py-4 text-[14px] leading-relaxed text-muted-foreground">
                    {panel.note}
                  </p>
                )}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
