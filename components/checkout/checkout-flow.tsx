'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, CheckCircle2, Mail, MessageCircle, Phone, ShieldCheck, User } from 'lucide-react'
import { Container } from '@/components/container'
import { WHATSAPP_DISPLAY, whatsappLink } from '@/lib/content'
import { PRICES, formatEuro, screensLabel, type Duration, type Screens } from '@/lib/plans'
import { cn } from '@/lib/utils'

const CONNECTION_METHODS = [
  'Line (username & password)',
  'Active code (18 caracteres)',
  'M3U (URL)',
  'Xtream Codes',
  'MAG (Portal URL)',
]

type Step = 'coords' | 'ready'

type FieldErrors = Partial<Record<'name' | 'email' | 'phone', string>>

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function CheckoutFlow({ duration, screens }: { duration: Duration; screens: Screens }) {
  const price = PRICES[duration][screens]
  const planLabel = `Abonnement IRON TV ${duration} Mois`

  const [step, setStep] = useState<Step>('coords')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [method, setMethod] = useState(CONNECTION_METHODS[0])
  const [errors, setErrors] = useState<FieldErrors>({})
  const [waUrl, setWaUrl] = useState('')

  const nameRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const phoneRef = useRef<HTMLInputElement>(null)

  function validate(): FieldErrors {
    const next: FieldErrors = {}

    if (name.trim().length < 2) {
      next.name = 'Indiquez votre nom complet.'
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      next.email = 'Saisissez une adresse e-mail valide (ex. vous@email.com).'
    }
    const digits = phone.replace(/[^\d]/g, '')
    if (digits.length < 8) {
      next.phone = 'Saisissez un numéro valide (au moins 8 chiffres).'
    }

    return next
  }

  function buildWhatsAppMessage() {
    return [
      'Bonjour, je souhaite commander un abonnement Iron TV.',
      '',
      `Formule : ${planLabel} — ${screensLabel(screens)}`,
      `Total : ${formatEuro(price)}`,
      `Nom complet : ${name.trim()}`,
      `E-mail : ${email.trim()}`,
      `Téléphone / WhatsApp : ${phone.trim()}`,
      `Méthode de connexion : ${method}`,
    ].join('\n')
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const found = validate()
    setErrors(found)

    if (found.name) {
      nameRef.current?.focus()
      return
    }
    if (found.email) {
      emailRef.current?.focus()
      return
    }
    if (found.phone) {
      phoneRef.current?.focus()
      return
    }

    const url = whatsappLink(buildWhatsAppMessage())
    setWaUrl(url)
    setStep('ready')
    window.open(url, '_blank', 'noopener,noreferrer')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const inputClass = (hasError: boolean) =>
    cn(
      'w-full rounded-xl border bg-white py-3.5 pl-11 pr-4 text-[15px] text-navy transition-colors placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2',
      hasError
        ? 'border-promo focus:border-promo focus:ring-promo/20'
        : 'border-border focus:border-brand focus:ring-brand/20',
    )

  return (
    <div className="bg-muted/50 py-10 sm:py-14">
      <Container>
        <nav aria-label="Étapes de la commande" className="mb-8 flex items-center gap-3 sm:gap-4">
          {[
            { id: 'coords', n: '1', label: 'Coordonnées' },
            { id: 'whatsapp', n: '2', label: 'Envoi sur WhatsApp' },
          ].map((item, index) => {
            const activeIndex = step === 'coords' ? 0 : 1
            const done = activeIndex > index
            const active = activeIndex === index

            return (
              <div key={item.id} className="flex flex-1 items-center gap-3 sm:gap-4">
                <span
                  aria-current={active ? 'step' : undefined}
                  className={cn(
                    'flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-bold',
                    done && 'bg-success text-white',
                    active && 'bg-brand text-white',
                    !done && !active && 'bg-white text-muted-foreground ring-1 ring-border',
                  )}
                >
                  {done ? <CheckCircle2 className="size-4" aria-hidden="true" /> : item.n}
                </span>
                <span className={cn('text-sm font-semibold sm:text-[15px]', active ? 'text-brand' : 'text-navy/70')}>
                  {item.label}
                </span>
                {index === 0 && (
                  <span className={cn('h-px flex-1', activeIndex > 0 ? 'bg-brand/40' : 'bg-border')} />
                )}
              </div>
            )
          })}
        </nav>

        {step === 'ready' ? (
          <div className="mx-auto max-w-2xl rounded-3xl border border-border bg-white p-8 text-center card-shadow sm:p-12">
            <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-whatsapp/10 text-whatsapp">
              <MessageCircle className="size-8" aria-hidden="true" />
            </span>
            <h1 className="mt-6 text-balance text-3xl font-extrabold tracking-tight text-navy">
              Dernière étape sur WhatsApp
            </h1>
            <p className="mx-auto mt-3 max-w-md text-pretty text-[15px] leading-relaxed text-muted-foreground">
              Votre commande est prête. WhatsApp s’ouvre dans un nouvel onglet avec un message prérempli à envoyer à
              notre équipe ({WHATSAPP_DISPLAY}) : il ne reste qu’à appuyer sur « Envoyer ».
            </p>

            <dl className="mx-auto mt-8 max-w-sm space-y-3 rounded-2xl bg-muted/70 p-6 text-left text-[15px]">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-muted-foreground">Formule</dt>
                <dd className="text-right font-semibold text-navy">
                  {duration} mois · {screensLabel(screens)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-muted-foreground">Total</dt>
                <dd className="font-bold text-navy">{formatEuro(price)}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-muted-foreground">Nom complet</dt>
                <dd className="text-right font-semibold text-navy">{name.trim()}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-muted-foreground">E-mail</dt>
                <dd className="text-right font-semibold text-navy">{email.trim()}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-muted-foreground">Téléphone</dt>
                <dd className="text-right font-semibold text-navy">{phone.trim()}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-muted-foreground">Connexion</dt>
                <dd className="text-right font-semibold text-navy">{method}</dd>
              </div>
            </dl>

            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-whatsapp px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-whatsapp-strong sm:w-auto"
              >
                <MessageCircle className="size-5" aria-hidden="true" />
                Ouvrir WhatsApp
              </a>
              <button
                type="button"
                onClick={() => {
                  setStep('coords')
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-white px-6 py-3.5 text-[15px] font-semibold text-navy transition-colors hover:border-brand/40 sm:w-auto"
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
                Modifier mes informations
              </button>
            </div>

            <p className="mx-auto mt-5 max-w-sm text-pretty text-[13px] leading-relaxed text-muted-foreground">
              WhatsApp ne s’est pas ouvert ? Cliquez sur « Ouvrir WhatsApp ». Notre équipe confirme ensuite votre
              formule et vous transmet vos accès.
            </p>

            <p className="mt-6 text-[12px] text-muted-foreground">
              <Link href="/tarifs" className="font-medium text-brand underline underline-offset-4">
                Revoir les formules
              </Link>
            </p>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] lg:items-start">
            <div>
              <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-brand">Votre commande</p>
              <h1 className="mt-3 text-balance text-3xl font-extrabold tracking-tight text-navy sm:text-[42px] sm:leading-tight">
                Finalisez votre commande
              </h1>
              <p className="mt-3 max-w-xl text-pretty text-[15px] leading-relaxed text-muted-foreground sm:text-base">
                Vérifiez votre offre et renseignez vos informations. En validant, WhatsApp s’ouvre avec votre
                récapitulatif prêt à envoyer à notre équipe.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-8 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="text-[14px] font-semibold text-navy">
                    Nom complet <span aria-hidden="true">*</span>
                  </label>
                  <div className="relative mt-2">
                    <User
                      className="pointer-events-none absolute left-3.5 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"
                      aria-hidden="true"
                    />
                    <input
                      ref={nameRef}
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      placeholder="Votre nom complet"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'name-error' : undefined}
                      className={inputClass(Boolean(errors.name))}
                    />
                  </div>
                  {errors.name && (
                    <p id="name-error" className="mt-1.5 text-[13px] text-promo">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="text-[14px] font-semibold text-navy">
                    Adresse e-mail <span aria-hidden="true">*</span>
                  </label>
                  <div className="relative mt-2">
                    <Mail
                      className="pointer-events-none absolute left-3.5 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"
                      aria-hidden="true"
                    />
                    <input
                      ref={emailRef}
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      placeholder="vous@email.com"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      className={inputClass(Boolean(errors.email))}
                    />
                  </div>
                  {errors.email && (
                    <p id="email-error" className="mt-1.5 text-[13px] text-promo">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="phone" className="text-[14px] font-semibold text-navy">
                    Téléphone ou WhatsApp <span aria-hidden="true">*</span>
                  </label>
                  <div className="relative mt-2">
                    <Phone
                      className="pointer-events-none absolute left-3.5 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"
                      aria-hidden="true"
                    />
                    <input
                      ref={phoneRef}
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      placeholder="+33 6 00 00 00 00"
                      value={phone}
                      onChange={(event) => setPhone(event.target.value)}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'phone-error' : undefined}
                      className={inputClass(Boolean(errors.phone))}
                    />
                  </div>
                  {errors.phone && (
                    <p id="phone-error" className="mt-1.5 text-[13px] text-promo">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="method" className="text-[14px] font-semibold text-navy">
                    Méthode de connexion <span aria-hidden="true">*</span>
                  </label>
                  <select
                    id="method"
                    name="method"
                    value={method}
                    onChange={(event) => setMethod(event.target.value)}
                    className="mt-2 w-full appearance-none rounded-xl border border-border bg-white px-4 py-3.5 text-[15px] text-navy transition-colors focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
                  >
                    {CONNECTION_METHODS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-whatsapp px-6 py-4 text-base font-semibold text-white transition-colors hover:bg-whatsapp-strong"
                  >
                    <MessageCircle className="size-5" aria-hidden="true" />
                    Envoyer ma commande sur WhatsApp
                    <ArrowRight className="size-5" aria-hidden="true" />
                  </button>
                  <p className="mt-3 text-center text-[13px] text-muted-foreground">
                    Aucun paiement en ligne · Notre équipe vous répond sur WhatsApp au {WHATSAPP_DISPLAY}
                  </p>
                </div>
              </form>
            </div>

            <aside aria-label="Récapitulatif de votre commande" className="lg:sticky lg:top-28">
              <div className="rounded-2xl border border-border bg-brand-soft/70 p-6 sm:p-7">
                <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-brand">Votre commande</p>

                <div className="mt-4 rounded-xl border border-border bg-white p-4">
                  <p className="text-[13px] text-muted-foreground">{screensLabel(screens)}</p>
                  <p className="mt-1 text-[15px] font-bold text-navy">{planLabel}</p>
                </div>

                <dl className="mt-5 space-y-3 text-[15px]">
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-muted-foreground">Sous-total</dt>
                    <dd className="font-semibold text-navy">{formatEuro(price)}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 border-t border-border pt-4">
                    <dt className="text-lg font-bold text-navy">Total</dt>
                    <dd className="text-3xl font-extrabold tracking-tight text-navy">{formatEuro(price)}</dd>
                  </div>
                </dl>

                <p className="mt-5 flex items-start gap-2 rounded-xl border border-whatsapp/25 bg-whatsapp/5 px-4 py-3 text-[13px] leading-relaxed text-whatsapp">
                  <ShieldCheck className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  Commande confirmée et accompagnée par notre équipe sur WhatsApp.
                </p>

                <div className="mt-4 rounded-xl border border-border bg-white p-4 text-center">
                  <p className="flex items-center justify-center gap-2 text-[14px] font-bold text-navy">
                    <MessageCircle className="size-4 text-whatsapp" aria-hidden="true" />
                    {WHATSAPP_DISPLAY}
                  </p>
                  <p className="mt-1 text-[12px] text-muted-foreground">Support 7j/7 · Réponse rapide</p>
                </div>

                <p className="mt-4 text-center text-[12px] leading-relaxed text-muted-foreground">
                  <Link href="/tarifs" className="font-medium text-brand underline underline-offset-4">
                    Modifier ma formule
                  </Link>
                </p>
              </div>
            </aside>
          </div>
        )}
      </Container>
    </div>
  )
}
