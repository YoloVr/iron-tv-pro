import Link from 'next/link'
import {
  ArrowUpRight,
  CheckCircle2,
  Download,
  KeyRound,
  MessageCircle,
  RefreshCw,
  ShieldCheck,
  Tv,
  Wifi,
} from 'lucide-react'
import { Container } from '@/components/container'
import { FaqAccordion } from '@/components/faq-accordion'
import { InstallAccordion } from '@/components/guide/install-accordion'
import {
  APK_URLS,
  GUIDE_FAQ,
  GUIDE_RESOURCES,
  GUIDE_SECTIONS,
  GUIDE_TROUBLESHOOT,
  SUPPORT_CHECKLIST,
  whatsappLink,
} from '@/lib/content'
import { cn } from '@/lib/utils'

const PREP_ITEMS = [
  {
    icon: Tv,
    title: 'Votre appareil',
    text: 'Repérez le modèle et le système dans les paramètres. Une Smart TV n’est pas forcément un Android TV.',
  },
  {
    icon: Wifi,
    title: 'Votre connexion',
    text: 'Connectez l’appareil à Internet. Privilégiez Ethernet ou un Wi-Fi proche du routeur pour stabiliser la lecture.',
  },
  {
    icon: KeyRound,
    title: 'Vos accès',
    text: 'Gardez les informations reçues avec votre offre. Télécharger l’application ne crée pas un abonnement.',
  },
]

const FIRST_LAUNCH = [
  {
    title: 'Ouvrez la bonne version',
    text: 'Vérifiez Pro ou Max dans les instructions associées à votre offre.',
  },
  {
    title: 'Suivez vos instructions d’activation',
    text: 'Les champs peuvent varier selon la version. Saisissez uniquement les informations fournies avec votre offre et demandées à l’écran, sans espace ajouté.',
  },
  {
    title: 'Vérifiez la lecture',
    text: 'Attendez la fin du chargement initial avec l’appareil connecté, puis lancez un contenu pour vérifier l’image et le son.',
  },
]

const GOOD_HABITS = [
  {
    icon: RefreshCw,
    title: 'Mettre à jour',
    text: 'Revenez sur la page de téléchargement ou suivez les indications du support. Gardez la même version Pro ou Max et conservez vos accès avant toute modification.',
  },
  {
    icon: ShieldCheck,
    title: 'Préserver vos réglages',
    text: 'Commencez par redémarrer ou vider le cache. Une réinitialisation ou une suppression des données peut effacer les préférences et la connexion enregistrée.',
  },
]

function GuideSection({
  id,
  index,
  eyebrow,
  title,
  description,
  children,
}: {
  id: string
  index: string
  eyebrow: string
  title: string
  description?: string
  children?: React.ReactNode
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-28 rounded-3xl border border-border bg-white p-6 card-shadow sm:p-10"
    >
      <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-brand">
        {index} / {eyebrow}
      </p>
      <h2
        id={`${id}-title`}
        className="mt-3 text-balance text-2xl font-extrabold tracking-tight text-navy sm:text-[32px] sm:leading-tight"
      >
        {title}
      </h2>
      {description && (
        <p className="mt-3 max-w-2xl text-pretty text-[15px] leading-relaxed text-muted-foreground sm:text-base">
          {description}
        </p>
      )}
      {children}
    </section>
  )
}

function NoteCallout({ title, children }: { title?: string; children: React.ReactNode }) {
  return (
    <div className="mt-6 rounded-xl border-l-4 border-brand bg-brand-soft px-5 py-4 text-[14px] leading-relaxed text-navy/85">
      {title && <strong className="block font-bold text-navy">{title}</strong>}
      {children}
    </div>
  )
}

export function GuideBody() {
  return (
    <div className="bg-muted/70 py-12 sm:py-16">
      <Container className="grid gap-8 lg:grid-cols-[270px_minmax(0,1fr)] lg:items-start">
        <aside className="lg:sticky lg:top-28">
          <div className="rounded-2xl border border-border bg-white p-6 card-shadow">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">Dans ce guide</p>
            <nav aria-label="Sommaire du guide" className="mt-4">
              <ul className="space-y-0.5">
                {GUIDE_SECTIONS.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="flex items-baseline gap-3 rounded-lg px-2 py-2 text-[14px] font-medium text-navy transition-colors hover:bg-brand-soft hover:text-brand"
                    >
                      <span className="text-[11px] font-bold tabular-nums text-brand">{section.n}</span>
                      {section.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="mt-4 border-t border-border pt-4">
              <p className="text-[14px] font-bold text-navy">Prêt à installer ?</p>
              <Link
                href="/telecharger"
                className="mt-1 inline-flex items-center gap-1 text-[13px] font-semibold text-brand hover:underline"
              >
                Accéder aux téléchargements
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </aside>

        <div className="space-y-6">
          <GuideSection
            id="preparation"
            index="01"
            eyebrow="Préparation"
            title="Préparer votre appareil avant d’installer Iron TV."
            description="Avant de télécharger l’APK, préparez ces trois éléments : votre appareil Android, votre connexion et vos accès."
          >
            <ul className="mt-8 grid gap-6 md:grid-cols-3">
              {PREP_ITEMS.map(({ icon: Icon, title, text }) => (
                <li key={title}>
                  <span className="flex size-11 items-center justify-center rounded-xl bg-brand-soft text-brand">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-base font-bold text-navy">{title}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-muted-foreground">{text}</p>
                </li>
              ))}
            </ul>
            <NoteCallout title="Vérifiez le système, pas seulement la marque.">
              Les fichiers APK proposés sont destinés à Android. Ils ne s’installent pas directement sur iPhone, iPad,
              Windows, macOS, Samsung Tizen, LG webOS ou Fire TV sous Vega OS. Pour ces appareils, demandez au support
              la solution disponible pour votre modèle.
            </NoteCallout>
          </GuideSection>

          <GuideSection
            id="application"
            index="02"
            eyebrow="Application"
            title="Iron TV Pro ou Iron TV Max : quelle version installer ?"
            description="Utilisez la version indiquée dans vos instructions d’activation. Ne supposez pas que les mêmes accès fonctionnent dans les deux applications."
          >
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              <article className="flex flex-col rounded-2xl border border-border bg-brand-soft/60 p-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand">Version Pro</p>
                <h3 className="mt-2 text-xl font-extrabold text-navy">Iron TV Pro</h3>
                <p className="mt-1.5 text-[15px] text-muted-foreground">
                  Pour les accès et instructions mentionnant Iron TV Pro.
                </p>
                <a
                  href={APK_URLS.pro}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-brand-strong"
                >
                  Télécharger Pro
                  <Download className="size-4" aria-hidden="true" />
                </a>
                <p className="mt-2 text-center text-[12px] text-muted-foreground">Fichier APK · Android</p>
              </article>

              <article className="flex flex-col rounded-2xl bg-gradient-to-br from-[#0b1020] via-[#22102e] to-[#4a1034] p-6 text-white">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-promo-light">Version Max</p>
                <h3 className="mt-2 text-xl font-extrabold">Iron TV Max</h3>
                <p className="mt-1.5 text-[15px] text-white/70">
                  Pour les accès et instructions mentionnant Iron TV Max.
                </p>
                <a
                  href={APK_URLS.max}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-promo px-5 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-promo-strong"
                >
                  Télécharger Max
                  <Download className="size-4" aria-hidden="true" />
                </a>
                <p className="mt-2 text-center text-[12px] text-white/50">Fichier APK · Android</p>
              </article>
            </div>
            <p className="mt-5 text-[15px] text-muted-foreground">
              Vous hésitez ? Faites confirmer votre version par le support avant l’installation.
            </p>
          </GuideSection>

          <GuideSection
            id="installation"
            index="03"
            eyebrow="Installation"
            title="Installer Iron TV sur Android TV, mobile, tablette ou Fire TV Stick."
            description="Ouvrez le panneau correspondant à votre système. Les noms des menus varient selon le fabricant et la version du logiciel."
          >
            <InstallAccordion />
            <p className="mt-6 text-[14px] text-muted-foreground">
              Repères système :{' '}
              <a
                href="https://support.google.com/android"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-brand underline underline-offset-4"
              >
                aide Android de Google
              </a>{' '}
              ·{' '}
              <a
                href="https://www.amazon.fr/gp/help/customer/display.html?nodeId=GDFU3JS5AL6SYHRD"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-brand underline underline-offset-4"
              >
                modèles et systèmes Fire TV d’Amazon
              </a>
              .
            </p>
          </GuideSection>

          <GuideSection
            id="connexion"
            index="04"
            eyebrow="Premier lancement"
            title="Première connexion : saisissez vos accès Iron TV."
            description="Suivez les instructions reçues avec votre offre, sans ajouter d’espace aux identifiants."
          >
            <ol className="mt-8 space-y-6">
              {FIRST_LAUNCH.map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-soft text-sm font-bold text-brand">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-navy">{step.title}</h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-muted-foreground">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <NoteCallout title="Un code ou un écran inattendu ?">
              Notez le libellé exact et contactez le support. L’activation dépend de votre version et de votre offre ;
              ce guide ne fournit aucun code universel.
            </NoteCallout>
          </GuideSection>

          <GuideSection
            id="depannage"
            index="05"
            eyebrow="Dépannage"
            title="Dépannage : un blocage ? Commencez ici."
            description="APK qui ne s’installe pas, identifiants refusés, lecture qui coupe : procédez dans l’ordre et relevez le message exact si la difficulté persiste."
          >
            <FaqAccordion items={GUIDE_TROUBLESHOOT} numbered={false} className="mt-8" />
          </GuideSection>

          <GuideSection
            id="habitudes"
            index="06"
            eyebrow="Bonnes habitudes"
            title="Mettre à jour Iron TV sans perdre vos réglages."
          >
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {GOOD_HABITS.map(({ icon: Icon, title, text }) => (
                <div key={title} className="rounded-2xl bg-muted/70 p-6">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-white text-brand card-shadow">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-base font-bold text-navy">{title}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-muted-foreground">{text}</p>
                </div>
              ))}
            </div>
          </GuideSection>

          <GuideSection
            id="faq"
            index="07"
            eyebrow="Questions fréquentes"
            title="FAQ : questions fréquentes sur Iron TV."
            description="Les réponses aux questions les plus courantes sur l’application, l’abonnement et le nombre d’écrans."
          >
            <FaqAccordion items={GUIDE_FAQ} numbered={false} className="mt-8" />
          </GuideSection>

          <GuideSection
            id="support"
            index="08"
            eyebrow="On vous accompagne"
            title="Support Iron TV : joindre l’assistance sur WhatsApp."
            description="Pour une réponse plus précise, préparez :"
          >
            <ul className="mt-6 space-y-3">
              {SUPPORT_CHECKLIST.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[15px] text-slate-700">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-success" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[14px] leading-relaxed text-muted-foreground">
              Une capture de l’erreur peut aider. Masquez votre mot de passe et vos informations personnelles.
            </p>
            <div className={cn('mt-6 flex flex-col gap-3 sm:flex-row sm:items-center')}>
              <a
                href={whatsappLink('Bonjour, j’ai besoin d’aide pour installer Iron TV.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-whatsapp px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-whatsapp-strong"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                Contacter le support WhatsApp
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
              <Link
                href="/telecharger"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-border px-6 py-3.5 text-[15px] font-semibold text-navy transition-colors hover:border-brand/40 hover:bg-brand-soft"
              >
                Page de téléchargement
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </GuideSection>

          <GuideSection
            id="ressources"
            index="09"
            eyebrow="Pour aller plus loin"
            title="Guides pratiques et tarifs."
            description="Nos articles détaillés et le comparatif des formules pour préparer votre installation."
          >
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {GUIDE_RESOURCES.map((resource) => (
                <li key={resource.href}>
                  <Link
                    href={resource.href}
                    className="flex h-full flex-col rounded-2xl border border-border bg-muted/40 p-5 transition-colors hover:border-brand/40 hover:bg-brand-soft/50"
                  >
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand">{resource.kicker}</span>
                    <span className="mt-1.5 text-pretty text-[16px] font-bold leading-snug text-navy">
                      {resource.title}
                    </span>
                    <span className="mt-1.5 flex-1 text-[14px] leading-relaxed text-muted-foreground">
                      {resource.text}
                    </span>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-semibold text-brand">
                      Découvrir
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </GuideSection>
        </div>
      </Container>
    </div>
  )
}
