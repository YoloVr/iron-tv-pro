'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  CreditCard,
  Landmark,
  Lock,
  Mail,
  Phone,
  ShieldCheck,
  User,
  Wallet,
} from 'lucide-react'
import { Container } from '@/components/container'
import { PaymentBadges } from '@/components/payment-badges'
import { PRICES, formatEuro, screensLabel, type Duration, type Screens } from '@/lib/plans'
import { cn } from '@/lib/utils'

const CONNECTION_METHODS = [
  'Line (username & password)',
  'Active code (18 caracteres)',
  'M3U (URL)',
  'Xtream Codes',
  'MAG (Portal URL)',
]

const PAYMENT_METHODS = [
  { id: 'card', label: 'Carte bancaire', note: 'Visa, Mastercard, CB', icon: CreditCard },
  { id: 'paypal', label: 'PayPal', note: 'Paiement via votre compte PayPal', icon: Wallet },
  { id: 'transfer', label: 'Virement bancaire', note: 'Coordonnées envoyées par e-mail', icon: Landmark },
]

type Step = 'coords' | 'payment' | 'done'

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
  const [payment, setPayment] = useState(PAYMENT_METHODS[0].id)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [reference, setReference] = useState('')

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

  function handleContinue(event: React.FormEvent<HTMLFormElement>) {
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

    setStep('payment')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handleConfirm(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setReference(`ITV-${Math.random().toString(36).slice(2, 8).toUpperCase()}`)
    setStep('done')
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
            { id: 'payment', n: '2', label: 'Paiement' },
          ].map((item, index) => {
            const activeIndex = step === 'coords' ? 0 : 1
            const currentIndex = index
            const done = activeIndex > currentIndex || step === 'done'
            const active = activeIndex === currentIndex && step !== 'done'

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
                  <span className={cn('h-px flex-1', activeIndex > 0 || step === 'done' ? 'bg-brand/40' : 'bg-border')} />
                )}
              </div>
            )
          })}
        </nav>

        {step === 'done' ? (
          <div className="mx-auto max-w-2xl rounded-3xl border border-border bg-white p-8 text-center card-shadow sm:p-12">
            <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-success-soft text-success">
              <CheckCircle2 className="size-8" aria-hidden="true" />
            </span>
            <h1 className="mt-6 text-balance text-3xl font-extrabold tracking-tight text-navy">
              Merci{name.trim() ? `, ${name.trim().split(' ')[0]}` : ''} !
            </h1>
            <p className="mx-auto mt-3 max-w-md text-pretty text-[15px] leading-relaxed text-muted-foreground">
              Votre commande de démonstration a bien été enregistrée sous la référence{' '}
              <strong className="font-semibold text-navy">{reference}</strong>. Aucun paiement n’a été débité.
            </p>

            <dl className="mx-auto mt-8 max-w-sm space-y-3 rounded-2xl bg-muted/70 p-6 text-left text-[15px]">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-muted-foreground">Formule</dt>
                <dd className="font-semibold text-navy">
                  {duration} mois · {screensLabel(screens)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-muted-foreground">Total</dt>
                <dd className="font-bold text-navy">{formatEuro(price)}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-muted-foreground">E-mail</dt>
                <dd className="font-semibold text-navy">{email}</dd>
              </div>
            </dl>

            <p className="mx-auto mt-6 max-w-md text-[13px] leading-relaxed text-muted-foreground">
              Pour transformer cette démonstration en commande réelle, contactez notre équipe : elle confirme la
              formule, la version Pro ou Max et vous transmet vos accès par e-mail.
            </p>

            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-brand-strong sm:w-auto"
              >
                Contacter le support
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href="/tarifs"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-white px-6 py-3.5 text-[15px] font-semibold text-navy transition-colors hover:border-brand/40 sm:w-auto"
              >
                Revoir les formules
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] lg:items-start">
            <div>
              {step === 'coords' ? (
                <>
                  <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-brand">Vos coordonnées</p>
                  <h1 className="mt-3 text-balance text-3xl font-extrabold tracking-tight text-navy sm:text-[42px] sm:leading-tight">
                    Finalisez votre commande
                  </h1>
                  <p className="mt-3 max-w-xl text-pretty text-[15px] leading-relaxed text-muted-foreground sm:text-base">
                    Vérifiez votre offre et renseignez vos informations. Aucun paiement n’est effectué à cette étape.
                  </p>

                  <form onSubmit={handleContinue} noValidate className="mt-8 grid gap-5 sm:grid-cols-2">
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
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-6 py-4 text-base font-semibold text-white transition-colors hover:bg-brand-strong"
                      >
                        Continuer vers le paiement
                        <ArrowRight className="size-5" aria-hidden="true" />
                      </button>
                      <p className="mt-3 text-center text-[13px] text-muted-foreground">
                        Aucun paiement à cette étape · Vos données sont protégées
                      </p>
                    </div>
                  </form>
                </>
              ) : (
                <>
                  <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-brand">Étape 2 · Paiement</p>
                  <h1 className="mt-3 text-balance text-3xl font-extrabold tracking-tight text-navy sm:text-[42px] sm:leading-tight">
                    Choisissez votre moyen de paiement
                  </h1>
                  <p className="mt-3 max-w-xl text-pretty text-[15px] leading-relaxed text-muted-foreground sm:text-base">
                    Vérifiez vos informations puis sélectionnez un moyen de paiement pour confirmer votre commande.
                  </p>

                  <div className="mt-6 rounded-xl border border-warn/30 bg-warn-soft px-5 py-4 text-[14px] leading-relaxed text-[#8a4b0f]">
                    <strong className="font-bold">Parcours de démonstration.</strong> Aucun paiement réel n’est encaissé
                    sur cette page et aucune carte n’est débitée. La commande est enregistrée à titre d’exemple.
                  </div>

                  <dl className="mt-8 grid gap-4 rounded-2xl border border-border bg-white p-6 text-[15px] sm:grid-cols-2">
                    <div>
                      <dt className="text-[13px] text-muted-foreground">Nom complet</dt>
                      <dd className="mt-0.5 font-semibold text-navy">{name}</dd>
                    </div>
                    <div>
                      <dt className="text-[13px] text-muted-foreground">Adresse e-mail</dt>
                      <dd className="mt-0.5 font-semibold text-navy">{email}</dd>
                    </div>
                    <div>
                      <dt className="text-[13px] text-muted-foreground">Téléphone ou WhatsApp</dt>
                      <dd className="mt-0.5 font-semibold text-navy">{phone}</dd>
                    </div>
                    <div>
                      <dt className="text-[13px] text-muted-foreground">Méthode de connexion</dt>
                      <dd className="mt-0.5 font-semibold text-navy">{method}</dd>
                    </div>
                  </dl>

                  <form onSubmit={handleConfirm} className="mt-8">
                    <fieldset>
                      <legend className="text-[14px] font-semibold text-navy">Moyen de paiement</legend>
                      <div className="mt-3 grid gap-3">
                        {PAYMENT_METHODS.map(({ id, label, note, icon: Icon }) => (
                          <label
                            key={id}
                            className={cn(
                              'flex cursor-pointer items-center gap-4 rounded-2xl border bg-white p-5 transition-colors',
                              payment === id ? 'border-brand ring-2 ring-brand/15' : 'border-border hover:border-brand/40',
                            )}
                          >
                            <input
                              type="radio"
                              name="payment"
                              value={id}
                              checked={payment === id}
                              onChange={() => setPayment(id)}
                              className="sr-only"
                            />
                            <span
                              className={cn(
                                'flex size-11 shrink-0 items-center justify-center rounded-xl',
                                payment === id ? 'bg-brand text-white' : 'bg-brand-soft text-brand',
                              )}
                            >
                              <Icon className="size-5" aria-hidden="true" />
                            </span>
                            <span className="flex-1">
                              <span className="block text-[15px] font-bold text-navy">{label}</span>
                              <span className="block text-[13px] text-muted-foreground">{note}</span>
                            </span>
                            <span
                              className={cn(
                                'flex size-5 items-center justify-center rounded-full border',
                                payment === id ? 'border-brand bg-brand' : 'border-border bg-white',
                              )}
                              aria-hidden="true"
                            >
                              {payment === id && <span className="size-2 rounded-full bg-white" />}
                            </span>
                          </label>
                        ))}
                      </div>
                    </fieldset>

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                      <button
                        type="submit"
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-brand px-6 py-4 text-base font-semibold text-white transition-colors hover:bg-brand-strong"
                      >
                        <Lock className="size-4" aria-hidden="true" />
                        Valider ma commande
                      </button>
                      <button
                        type="button"
                        onClick={() => setStep('coords')}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-white px-6 py-4 text-[15px] font-semibold text-navy transition-colors hover:border-brand/40"
                      >
                        <ArrowLeft className="size-4" aria-hidden="true" />
                        Modifier mes coordonnées
                      </button>
                    </div>
                  </form>
                </>
              )}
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

                <p className="mt-5 flex items-start gap-2 rounded-xl border border-success/25 bg-success-soft px-4 py-3 text-[13px] leading-relaxed text-success">
                  <ShieldCheck className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  Votre commande et votre paiement restent protégés.
                </p>

                <div className="mt-4 rounded-xl border border-border bg-white p-4">
                  <p className="text-center text-[12px] text-muted-foreground">Paiement 100 % sécurisé</p>
                  <PaymentBadges className="mt-3 justify-center" />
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
