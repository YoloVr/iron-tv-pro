import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, CalendarDays, Clock, MessageCircle } from 'lucide-react'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { Container } from '@/components/container'
import { FaqAccordion } from '@/components/faq-accordion'
import { JsonLd } from '@/components/json-ld'
import { BLOG_POSTS, getBlogPost } from '@/lib/content'
import { blogPostingSchema, blogRefSchema, breadcrumbSchema, faqPageSchema, graph, webPageSchema } from '@/lib/schema'
import { buildMetadata } from '@/lib/seo'

export const dynamicParams = false

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }))
}

type PageProps = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const post = getBlogPost(slug)

  if (!post) {
    return { title: 'Article introuvable', robots: { index: false, follow: false } }
  }

  return buildMetadata({
    title: post.seoTitle,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    keywords: [post.category, 'Iron TV Pro', 'abonnement IPTV', post.shortTitle, ...post.tags],
    type: 'article',
    publishedTime: post.dateIso,
    modifiedTime: post.updatedIso,
    section: post.category,
    tags: post.tags,
  })
}

const RESOURCES = [
  {
    href: '/tarifs',
    title: 'Comparer les formules',
    text: 'Durées de 3 à 24 mois et jusqu’à 4 écrans simultanés, avec des prix totaux affichés.',
  },
  {
    href: '/telecharger',
    title: 'Télécharger l’application',
    text: 'Iron TV Pro ou Iron TV Max en APK pour Android TV, mobile, tablette et Fire TV Stick.',
  },
  {
    href: '/guide',
    title: 'Suivre le guide d’installation',
    text: 'Préparer l’appareil, installer l’application, se connecter et résoudre les problèmes courants.',
  },
  {
    href: '/#faq',
    title: 'Consulter la FAQ',
    text: 'Les réponses aux questions fréquentes sur les formules, les appareils, l’activation et le support.',
  },
]

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params
  const post = getBlogPost(slug)

  if (!post) notFound()

  const breadcrumbs = [
    { name: 'Accueil', path: '/' },
    { name: 'Blog', path: '/blog' },
    { name: post.shortTitle, path: `/blog/${post.slug}` },
  ]
  const related = BLOG_POSTS.filter((item) => item.slug !== post.slug)

  return (
    <div className="bg-muted/60 py-14 sm:py-20">
      <JsonLd
        data={graph([
          webPageSchema({
            path: `/blog/${post.slug}`,
            name: post.title,
            description: post.excerpt,
            breadcrumb: `/blog/${post.slug}`,
          }),
          blogPostingSchema(post),
          blogRefSchema(),
          breadcrumbSchema(breadcrumbs),
          ...(post.faqs?.length ? [faqPageSchema(post.faqs, `/blog/${post.slug}`)] : []),
        ])}
      />
      <Container className="max-w-3xl">
        <Breadcrumbs items={breadcrumbs} />

        <article className="rounded-3xl border border-border bg-white p-7 card-shadow sm:p-10">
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

          <h1 className="mt-5 text-balance text-3xl font-extrabold leading-[1.12] tracking-tight text-navy sm:text-4xl">
            {post.title}
          </h1>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">{post.excerpt}</p>

          <div className="mt-6 space-y-8 border-t border-border pt-6">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-balance text-xl font-extrabold tracking-tight text-navy sm:text-2xl">
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-4 text-[15px] leading-relaxed text-slate-700 sm:text-base">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {post.faqs?.length ? (
            <section aria-labelledby="faq-article" className="mt-8 border-t border-border pt-6">
              <h2
                id="faq-article"
                className="text-balance text-xl font-extrabold tracking-tight text-navy sm:text-2xl"
              >
                Questions fréquentes
              </h2>
              <FaqAccordion items={post.faqs} numbered={false} className="mt-4" />
            </section>
          ) : null}

          <ul className="mt-8 flex flex-wrap gap-2" aria-label="Mots-clés de l’article">
            {post.tags.map((tag) => (
              <li key={tag} className="rounded-full border border-border bg-muted px-3 py-1 text-[13px] font-medium text-navy">
                {tag}
              </li>
            ))}
          </ul>

          <p className="mt-5 text-[13px] text-muted-foreground">
            Par l’équipe Iron TV · Publié le <time dateTime={post.dateIso}>{post.date}</time> · Mis à jour le{' '}
            <time dateTime={post.updatedIso}>
              {new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
                new Date(post.updatedIso),
              )}
            </time>
          </p>
        </article>

        <section
          aria-labelledby="ressources"
          className="mt-8 rounded-3xl border border-border bg-white p-7 card-shadow sm:p-10"
        >
          <h2 id="ressources" className="text-xl font-extrabold tracking-tight text-navy sm:text-2xl">
            Pour aller plus loin
          </h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2">
            {RESOURCES.map((resource) => (
              <li key={resource.href}>
                <Link
                  href={resource.href}
                  className="flex h-full flex-col rounded-2xl border border-border bg-muted/40 p-5 transition-colors hover:border-brand/40"
                >
                  <span className="text-[15px] font-bold text-navy">{resource.title}</span>
                  <span className="mt-1.5 flex-1 text-[14px] leading-relaxed text-muted-foreground">{resource.text}</span>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-semibold text-brand">
                    Découvrir
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-labelledby="a-lire"
          className="mt-8 rounded-3xl border border-border bg-white p-7 card-shadow sm:p-10"
        >
          <h2 id="a-lire" className="text-xl font-extrabold tracking-tight text-navy sm:text-2xl">
            À lire aussi
          </h2>
          <ul className="mt-5 divide-y divide-border">
            {related.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/blog/${item.slug}`}
                  className="group flex items-start gap-4 py-4 first:pt-0 last:pb-0"
                >
                  <span className="flex-1">
                    <span className="block text-[13px] font-semibold text-brand">{item.category}</span>
                    <span className="mt-1 block text-balance text-[16px] font-bold leading-snug text-navy underline-offset-4 group-hover:text-brand group-hover:underline">
                      {item.title}
                    </span>
                    <span className="mt-1 block text-[14px] leading-relaxed text-muted-foreground">{item.excerpt}</span>
                  </span>
                  <ArrowRight
                    className="mt-1 size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-brand"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-8 rounded-3xl border border-border bg-white p-7 text-center card-shadow sm:p-10">
          <h2 className="text-xl font-extrabold text-navy sm:text-2xl">Une question après votre lecture ?</h2>
          <p className="mx-auto mt-2 max-w-xl text-pretty text-[15px] leading-relaxed text-muted-foreground">
            Notre équipe répond en moins de 2 heures, 24h/24, sur WhatsApp ou via le formulaire de contact.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-brand-strong sm:w-auto"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              Contacter le support
            </Link>
            <Link
              href="/blog"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-white px-6 py-3.5 text-[15px] font-semibold text-navy transition-colors hover:border-brand/40 sm:w-auto"
            >
              Tous les articles
            </Link>
          </div>
        </div>
      </Container>
    </div>
  )
}
