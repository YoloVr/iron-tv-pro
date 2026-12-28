import { Breadcrumbs, type BreadcrumbItem } from '@/components/breadcrumbs'
import { Container } from '@/components/container'
import { cn } from '@/lib/utils'

export function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumbs,
  children,
  className,
}: {
  eyebrow: string
  title: React.ReactNode
  description?: React.ReactNode
  breadcrumbs?: BreadcrumbItem[]
  children?: React.ReactNode
  className?: string
}) {
  return (
    <section className={cn('hero-mesh text-white', className)}>
      <Container className="py-14 sm:py-20">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} variant="hero" />}
        <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-brand-tint">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-balance text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-white/75">{description}</p>
        )}
        {children}
      </Container>
    </section>
  )
}
