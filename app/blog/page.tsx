import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, CalendarDays, Clock } from 'lucide-react'
import { Container } from '@/components/container'
import { FaqAccordion } from '@/components/faq-accordion'
import { JsonLd } from '@/components/json-ld'
import { PageHeader } from '@/components/page-header'
import { BLOG_FAQ, BLOG_POSTS } from '@/lib/content'
import { blogFaqSchema, blogSchema, breadcrumbSchema, graph, webPageSchema } from '@/lib/schema'
import { buildMetadata } from '@/lib/seo'

const TITLE = 'Blog Iron TV : conseils, guides et astuces'
const DESCRIPTION =
  'Guides et conseils Iron TV : prix d’un abonnement IPTV, chaînes et contenus à choisir, connexion 4K, installation Android TV ou Fire TV Stick, replay et multi-écrans.'

const BREADCRUMBS = [
  { name: 'Accueil', path: '/' },
  { name: 'Blog', path: '/blog' },
]

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: '/blog',
  keywords: [
    'blog Iron TV',
    'prix abonnement IPTV',
    'combien coûte un abonnement IPTV',
    'tarif IPTV France',
    'connexion IPTV 4K',
    'installer IPTV Android TV',
    'installer IPTV Fire TV Stick',
    'replay IPTV 7 jours',
    'multi-écrans IPTV',
    'comparatif IPTV câble satellite streaming',
    'chaînes IPTV',
    'quelles chaînes IPTV choisir',
    'bouquet sport IPTV',
    'chaînes jeunesse IPTV',
    'conseils IPTV',
  ],
})

export default function BlogPage() {
  return (
    <>
      <JsonLd
        data={graph([
          webPageSchema({
            path: '/blog',
            name: TITLE,
            description: DESCRIPTION,
            type: 'CollectionPage',
            breadcrumb: '/blog',
          }),
          blogSchema(),
          blogFaqSchema(),
          breadcrumbSchema(BREADCRUMBS),
        ])}
      />
      <PageHeader
        breadcrumbs={BREADCRUMBS}
        eyebrow="Blog"
        title="Conseils, guides et astuces Iron TV."
        description="Nos repères pratiques pour profiter de vos chaînes, de vos films et du sport dans les meilleures conditions."
      >
        <a
          href="/blog/rss.xml"
          className="mt-6 inline-flex items-center gap-2 text-[14px] font-semibold text-white/90 underline-offset-4 transition-colors hover:text-white hover:underline"
        >
          S’abonner au flux RSS du blog
        </a>
      </PageHeader>

      <section className="bg-muted/60 py-14 sm:py-20">
        <Container className="max-w-4xl space-y-8">
          {BLOG_POSTS.map((post) => (
            <article key={post.slug} className="rounded-3xl border border-border bg-white p-7 card-shadow sm:p-10">
              <div className="flex flex-wrap items-center gap-3 text-[13px]">
                <span className="rounded-full bg-brand-soft px-3 py-1 font-semibold text-brand">{post.category}</span>
                <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                  <CalendarDays className="size-3.5" aria-hidden="true" />
                  <time dateTime={post.dateIso}>{post.date}</time>
                </span>
                <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                  <Clock className="size-3.5" aria-hidden="true" />
                  Lecture {post.readTime}
                </span>
              </div>

              <h2 className="mt-4 text-balance text-2xl font-extrabold tracking-tight text-navy sm:text-[28px] sm:leading-snug">
                <Link href={`/blog/${post.slug}`} className="underline-offset-4 transition-colors hover:text-brand hover:underline">
                  {post.title}
                </Link>
              </h2>
              <p className="mt-3 text-pretty text-[15px] leading-relaxed text-muted-foreground sm:text-base">
                {post.excerpt}
              </p>

              <Link
                href={`/blog/${post.slug}`}
                className="mt-5 inline-flex items-center gap-2 text-[15px] font-semibold text-brand underline-offset-4 hover:underline"
              >
                Lire l’article
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </article>
          ))}

          <div className="rounded-3xl border border-border bg-white p-7 text-center card-shadow sm:p-10">
            <h2 className="text-xl font-extrabold text-navy sm:text-2xl">Une question après votre lecture ?</h2>
            <p className="mx-auto mt-2 max-w-xl text-pretty text-[15px] leading-relaxed text-muted-foreground">
              Notre équipe répond en moins de 2 heures, 24h/24, sur WhatsApp ou via le formulaire de contact.
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-brand-strong sm:w-auto"
              >
                Contacter le support
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href="/guide"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-white px-6 py-3.5 text-[15px] font-semibold text-navy transition-colors hover:border-brand/40 sm:w-auto"
              >
                Ouvrir le guide
              </Link>
              <Link
                href="#faq-blog"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-white px-6 py-3.5 text-[15px] font-semibold text-navy transition-colors hover:border-brand/40 sm:w-auto"
              >
                Consulter la FAQ
              </Link>
            </div>
          </div>

          <section
            id="faq-blog"
            aria-labelledby="faq-blog-title"
            className="scroll-mt-24 rounded-3xl border border-border bg-white p-7 card-shadow sm:p-10"
          >
            <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-brand">FAQ</p>
            <h2 id="faq-blog-title" className="mt-2 text-balance text-xl font-extrabold tracking-tight text-navy sm:text-2xl">
              Questions fréquentes sur le blog
            </h2>
            <p className="mt-2 max-w-2xl text-pretty text-[15px] leading-relaxed text-muted-foreground">
              Choisir une formule, installer l’application, trouver la bonne version : les réponses aux questions les plus courantes.
            </p>
            <FaqAccordion items={BLOG_FAQ} numbered={false} className="mt-6" />
          </section>
        </Container>
      </section>
    </>
  )
}
