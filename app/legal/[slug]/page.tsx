import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { Container } from '@/components/container'
import { JsonLd } from '@/components/json-ld'
import { LEGAL_DOCS, LEGAL_SLUGS } from '@/lib/legal'
import { breadcrumbSchema, graph, webPageSchema } from '@/lib/schema'
import { buildMetadata } from '@/lib/seo'
import { SITE } from '@/lib/site'

export function generateStaticParams() {
  return LEGAL_SLUGS.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const doc = LEGAL_DOCS[slug]
  const path = `/legal/${slug}`

  if (!doc) {
    return { title: 'Document juridique', robots: { index: false, follow: true } }
  }

  return buildMetadata({
    title: doc.seoTitle ?? doc.title,
    description: doc.intro,
    path,
  })
}

export default async function LegalPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const doc = LEGAL_DOCS[slug]

  if (!doc) notFound()

  const breadcrumbs = [
    { name: 'Accueil', path: '/' },
    { name: doc.title, path: `/legal/${slug}` },
  ]

  return (
    <div className="bg-muted/50 py-14 sm:py-20">
      <JsonLd
        data={graph([
          webPageSchema({
            path: `/legal/${slug}`,
            name: `${doc.title} — ${SITE.name}`,
            description: doc.intro,
            breadcrumb: `/legal/${slug}`,
          }),
          breadcrumbSchema(breadcrumbs),
        ])}
      />
      <Container className="max-w-3xl">
        <Breadcrumbs items={breadcrumbs} />
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-brand underline-offset-4 hover:underline"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Retour à l’accueil
        </Link>
        <h1 className="mt-6 text-balance text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">{doc.title}</h1>
        <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">{doc.intro}</p>

        <div className="mt-10 space-y-6">
          {doc.sections.map((section) => (
            <section key={section.heading} className="rounded-2xl border border-border bg-white p-6 card-shadow sm:p-8">
              <h2 className="text-xl font-bold text-navy">{section.heading}</h2>
              <p className="mt-3 text-pretty text-[15px] leading-relaxed text-slate-700">{section.body}</p>
            </section>
          ))}
        </div>

        <p className="mt-8 text-[13px] leading-relaxed text-muted-foreground">
          Ce texte est fourni à titre informatif pour la présentation du site et ne constitue pas un conseil juridique.
          Dernière mise à jour : décembre 2026.
        </p>
      </Container>
    </div>
  )
}
