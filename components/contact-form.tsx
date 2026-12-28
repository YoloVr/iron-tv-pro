'use client'

import { useState } from 'react'
import { MessageCircle } from 'lucide-react'
import { WHATSAPP_DISPLAY, whatsappLink } from '@/lib/content'
import { cn } from '@/lib/utils'

const SUBJECTS = [
  'Question sur une formule',
  'Installation de l’application',
  'Suivi de commande',
  'Autre demande',
]

type Errors = Partial<Record<'name' | 'email' | 'message', string>>

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function ContactForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [device, setDevice] = useState('')
  const [subject, setSubject] = useState(SUBJECTS[0])
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<Errors>({})
  const [waHref, setWaHref] = useState('')

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const next: Errors = {}

    if (name.trim().length < 2) next.name = 'Indiquez votre nom.'
    if (!EMAIL_PATTERN.test(email.trim())) next.email = 'Saisissez une adresse e-mail valide.'
    if (message.trim().length < 10) next.message = 'Décrivez votre demande en quelques mots (10 caractères minimum).'

    setErrors(next)
    if (Object.keys(next).length > 0) return

    const body = [
      'Bonjour, je vous contacte depuis le site Iron TV.',
      '',
      `Sujet : ${subject}`,
      `Nom : ${name.trim()}`,
      `E-mail : ${email.trim()}`,
      device.trim() ? `Appareil : ${device.trim()}` : null,
      '',
      message.trim(),
    ]
      .filter((line): line is string => line !== null)
      .join('\n')

    const href = whatsappLink(body)
    setWaHref(href)
    window.open(href, '_blank', 'noopener,noreferrer')
  }

  const fieldClass = (hasError: boolean) =>
    cn(
      'mt-2 w-full rounded-xl border bg-white px-4 py-3.5 text-[15px] text-navy transition-colors placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2',
      hasError ? 'border-promo focus:border-promo focus:ring-promo/20' : 'border-border focus:border-brand focus:ring-brand/20',
    )

  return (
    <form onSubmit={handleSubmit} noValidate className="rounded-3xl border border-border bg-white p-6 card-shadow sm:p-8">
      <h2 className="text-xl font-bold text-navy">Écrire à l’équipe</h2>
      <p className="mt-1.5 text-[15px] text-muted-foreground">
        Votre message s’ouvre dans WhatsApp, prérempli avec les informations ci-dessous.
      </p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="text-[14px] font-semibold text-navy">
            Nom <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            placeholder="Votre nom"
            className={fieldClass(Boolean(errors.name))}
          />
          {errors.name && (
            <p id="contact-name-error" className="mt-1.5 text-[13px] text-promo">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-email" className="text-[14px] font-semibold text-navy">
            E-mail <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            placeholder="vous@email.com"
            className={fieldClass(Boolean(errors.email))}
          />
          {errors.email && (
            <p id="contact-email-error" className="mt-1.5 text-[13px] text-promo">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-subject" className="text-[14px] font-semibold text-navy">
            Sujet
          </label>
          <select
            id="contact-subject"
            name="subject"
            value={subject}
            onChange={(event) => setSubject(event.target.value)}
            className="mt-2 w-full appearance-none rounded-xl border border-border bg-white px-4 py-3.5 text-[15px] text-navy focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
          >
            {SUBJECTS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="contact-device" className="text-[14px] font-semibold text-navy">
            Appareil <span className="font-normal text-muted-foreground">(facultatif)</span>
          </label>
          <input
            id="contact-device"
            name="device"
            type="text"
            value={device}
            onChange={(event) => setDevice(event.target.value)}
            placeholder="Ex. Android TV, Fire TV Stick…"
            className={fieldClass(false)}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="contact-message" className="text-[14px] font-semibold text-navy">
            Message <span aria-hidden="true">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'contact-message-error' : undefined}
            placeholder="Décrivez votre demande : formule souhaitée, version Pro ou Max, message exact affiché…"
            className={fieldClass(Boolean(errors.message))}
          />
          {errors.message && (
            <p id="contact-message-error" className="mt-1.5 text-[13px] text-promo">
              {errors.message}
            </p>
          )}
        </div>
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-whatsapp px-6 py-4 text-base font-semibold text-white transition-colors hover:bg-whatsapp-strong sm:w-auto sm:px-8"
      >
        <MessageCircle className="size-4" aria-hidden="true" />
        Envoyer sur WhatsApp
      </button>

      {waHref && (
        <p role="status" className="mt-4 text-[13px] leading-relaxed text-muted-foreground">
          WhatsApp aurait dû s’ouvrir. Si rien ne se passe,{' '}
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-whatsapp underline underline-offset-4"
          >
            cliquez ici pour ouvrir la conversation
          </a>{' '}
          ({WHATSAPP_DISPLAY}).
        </p>
      )}
    </form>
  )
}
