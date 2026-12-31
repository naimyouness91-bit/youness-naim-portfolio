import { useEffect, useRef, useState } from 'react'
import { AtSign, ArrowUpRight, Mail, MapPin, Phone, Send } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import {
  CONTACT_EMAIL,
  CONTACT_LOCATION,
  CONTACT_PHONE,
  CONTACT_PHONE_HREF,
  GITHUB_HANDLE,
  GITHUB_PROFILE,
  LINKEDIN_HANDLE,
  LINKEDIN_PROFILE,
} from '../data/profile'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const CONTACT_ENDPOINT = (import.meta.env.VITE_CONTACT_ENDPOINT || '').trim()

const REVEAL_BASE = 'transition-all duration-500 ease-out will-change-transform'
const revealState = (isVisible) =>
  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'

const FIELD_ORDER = ['name', 'email', 'message']

function GithubMark({ size = 18 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2c-3.2.7-3.88-1.54-3.88-1.54-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5z" />
    </svg>
  )
}

function LinkedinMark({ size = 18 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  )
}

const CONTACT_INFO = [
  {
    id: 'email',
    labelKey: 'email',
    value: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
    icon: Mail,
  },
  {
    id: 'github',
    labelKey: 'github',
    value: GITHUB_HANDLE,
    href: GITHUB_PROFILE,
    icon: GithubMark,
    external: true,
  },
  {
    id: 'linkedin',
    labelKey: 'linkedin',
    value: LINKEDIN_HANDLE,
    href: LINKEDIN_PROFILE,
    icon: LinkedinMark,
    external: true,
  },
  {
    id: 'phone',
    labelKey: 'phone',
    value: CONTACT_PHONE,
    href: CONTACT_PHONE_HREF,
    icon: Phone,
  },
  {
    id: 'location',
    labelKey: 'location',
    value: CONTACT_LOCATION,
    href: null,
    icon: MapPin,
  },
]

const FIELD_BASE =
  'mt-2 w-full rounded-lg border bg-[color:var(--bg-secondary)]/70 px-3.5 py-2.5 text-[color:var(--text-primary)] placeholder:text-[color:var(--text-muted)] shadow-sm transition-colors duration-200 hover:border-[color:var(--border-default)] focus:outline-none focus:ring-2'
const FIELD_OK =
  'border-[color:var(--border-subtle)] focus:border-[color:var(--accent-primary)] focus:ring-[color:var(--accent-primary)]/20'
const FIELD_ERROR =
  'border-[#f87171] focus:border-[#f87171] focus:ring-[#f87171]/25'

const CARD_GLOW =
  'pointer-events-none absolute inset-x-0 top-0 h-px scale-x-0 bg-gradient-to-r from-transparent via-[color:var(--accent-primary)]/70 to-transparent transition-transform duration-300 ease-out group-hover:scale-x-100 motion-reduce:transition-none motion-reduce:group-hover:scale-x-0'

const ROW_CLASS =
  'group flex items-center gap-3.5 rounded-lg px-2 py-3 transition-colors duration-200'

export default function Contact() {
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === 'undefined') return true
    return (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    )
  })
  const [formStatus, setFormStatus] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errors, setErrors] = useState({})
  const sectionRef = useRef(null)
  const formRef = useRef(null)
  const statusRef = useRef(null)
  const { t } = useLanguage()

  useEffect(() => {
    if (isVisible) return
    if (typeof IntersectionObserver === 'undefined') return

    const node = sectionRef.current
    if (!node) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [isVisible])

  useEffect(() => {
    if (formStatus && statusRef.current) {
      statusRef.current.focus()
    }
  }, [formStatus])

  const clearFieldError = (field) => {
    setErrors((prev) => {
      if (!prev[field]) {
        return prev
      }
      const next = { ...prev }
      delete next[field]
      return next
    })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const form = formRef.current
    if (!form || isSubmitting) {
      return
    }

    const data = new FormData(form)
    const name = String(data.get('name') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()

    const nextErrors = {}
    if (!name) {
      nextErrors.name = t.contact.form.requiredError
    }
    if (!email) {
      nextErrors.email = t.contact.form.requiredError
    } else if (!EMAIL_REGEX.test(email)) {
      nextErrors.email = t.contact.form.emailError
    }
    if (!message) {
      nextErrors.message = t.contact.form.requiredError
    }

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setFormStatus(null)
      const firstInvalid = FIELD_ORDER.find((field) => nextErrors[field])
      if (firstInvalid) {
        form.elements[firstInvalid]?.focus()
      }
      return
    }

    const subject = `${t.contact.form.mailSubject} ? ${name}`
    const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`${message}\n\n${name}\n${email}`)}`

    if (!CONTACT_ENDPOINT) {
      setFormStatus({ type: 'notConfigured', mailto })
      return
    }

    setIsSubmitting(true)
    setFormStatus(null)

    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: subject,
        }),
      })

      if (!response.ok) {
        throw new Error('Contact form submission failed')
      }

      form.reset()
      setErrors({})
      setFormStatus({ type: 'success' })
    } catch {
      setFormStatus({ type: 'error', mailto })
    } finally {
      setIsSubmitting(false)
    }
  }

  const fieldClass = (field) =>
    `${FIELD_BASE} ${errors[field] ? FIELD_ERROR : FIELD_OK}`

  return (
    <section id="contact" className="section-spacing relative" ref={sectionRef}>
      <div className="container">
        <div className={`${REVEAL_BASE} ${revealState(isVisible)}`}>
          <span className="text-sm font-medium uppercase tracking-wide text-[color:var(--accent-primary)]">
            {t.contact.eyebrow}
          </span>
          <h2 className="mt-4 font-semibold tracking-tight text-[color:var(--text-primary)]">
            {t.contact.title}
          </h2>
          <p className="mt-4 max-w-3xl text-pretty text-lg text-[color:var(--text-secondary)]">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="mt-10 grid items-stretch gap-6 md:grid-cols-2 md:gap-10">
          <div className={`h-full ${REVEAL_BASE} delay-75 ${revealState(isVisible)}`}>
            <div
              aria-labelledby="contact-info-title"
              className="card group relative flex h-full flex-col overflow-hidden transition-all duration-300 ease-out hover:border-[color:var(--border-hover)] hover:shadow-[0_22px_55px_-26px_var(--accent-border)]"
            >
              <span className={CARD_GLOW} aria-hidden="true" />

              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[color:var(--accent-border)] bg-[color:var(--accent-subtle)] text-[color:var(--accent-primary)] transition-colors duration-300 group-hover:bg-[color:var(--accent-primary)] group-hover:text-[color:var(--accent-on-primary)]">
                  <AtSign size={20} aria-hidden="true" />
                </span>
                <h3
                  id="contact-info-title"
                  className="text-lg font-semibold text-[color:var(--text-primary)]"
                >
                  {t.contact.infoTitle}
                </h3>
              </div>

              <ul className="mt-5 flex flex-1 flex-col justify-between divide-y divide-[color:var(--border-subtle)]">
                {CONTACT_INFO.map((item) => {
                  const Icon = item.icon

                  const rowContent = (
                    <>
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[color:var(--border-subtle)] bg-[color:var(--surface-hover)] text-[color:var(--accent-primary)] transition-colors duration-300 group-hover:border-[color:var(--accent-border)] group-hover:bg-[color:var(--accent-subtle)]">
                        <Icon size={18} aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-xs font-medium uppercase tracking-wide text-[color:var(--text-muted)]">
                          {t.contact.info[item.labelKey]}
                        </span>
                        <span className="mt-0.5 block text-base font-medium leading-snug text-[color:var(--text-primary)] [overflow-wrap:anywhere]">
                          <span dir="ltr">{item.value}</span>
                        </span>
                      </span>
                      {item.external && (
                        <ArrowUpRight
                          size={16}
                          aria-hidden="true"
                          className="mt-1 shrink-0 self-start text-[color:var(--text-muted)] opacity-70 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[color:var(--accent-primary)] group-hover:opacity-100 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0 rtl:-scale-x-100"
                        />
                      )}
                    </>
                  )

                  return (
                    <li key={item.id}>
                      {item.href ? (
                        <a
                          href={item.href}
                          {...(item.external
                            ? { target: '_blank', rel: 'noopener noreferrer' }
                            : {})}
                          className={`${ROW_CLASS} hover:bg-[color:var(--surface-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--surface)]`}
                        >
                          {rowContent}
                        </a>
                      ) : (
                        <div className={ROW_CLASS}>{rowContent}</div>
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>

          <div className={`h-full ${REVEAL_BASE} delay-150 ${revealState(isVisible)}`}>
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              aria-labelledby="contact-form-title"
              className="card group relative flex h-full flex-col space-y-5 overflow-hidden"
              noValidate
            >
              <span className={CARD_GLOW} aria-hidden="true" />

              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[color:var(--accent-border)] bg-[color:var(--accent-subtle)] text-[color:var(--accent-primary)] transition-colors duration-300 group-hover:bg-[color:var(--accent-primary)] group-hover:text-[color:var(--accent-on-primary)]">
                  <Send size={20} aria-hidden="true" />
                </span>
                <h3
                  id="contact-form-title"
                  className="text-lg font-semibold text-[color:var(--text-primary)]"
                >
                  {t.contact.form.title}
                </h3>
              </div>

              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-[color:var(--text-primary)]"
                >
                  {t.contact.form.name}
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  autoComplete="name"
                  aria-invalid={errors.name ? true : undefined}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                  onChange={() => clearFieldError('name')}
                  className={fieldClass('name')}
                  placeholder={t.contact.form.namePlaceholder}
                />
                {errors.name && (
                  <p id="name-error" role="alert" className="mt-1.5 text-sm text-[#f87171]">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-[color:var(--text-primary)]"
                >
                  {t.contact.form.email}
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  autoComplete="email"
                  aria-invalid={errors.email ? true : undefined}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  onChange={() => clearFieldError('email')}
                  className={fieldClass('email')}
                  placeholder={t.contact.form.emailPlaceholder}
                />
                {errors.email && (
                  <p id="email-error" role="alert" className="mt-1.5 text-sm text-[#f87171]">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-[color:var(--text-primary)]"
                >
                  {t.contact.form.message}
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  aria-invalid={errors.message ? true : undefined}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  onChange={() => clearFieldError('message')}
                  className={`${fieldClass('message')} resize-y`}
                  placeholder={t.contact.form.messagePlaceholder}
                />
                {errors.message && (
                  <p id="message-error" role="alert" className="mt-1.5 text-sm text-[#f87171]">
                    {errors.message}
                  </p>
                )}
              </div>

              {formStatus && (
                <div
                  ref={statusRef}
                  tabIndex={-1}
                  role={formStatus.type === 'success' ? 'status' : 'alert'}
                  aria-live={formStatus.type === 'success' ? 'polite' : 'assertive'}
                  className={`rounded-lg border px-3 py-3 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--surface)] ${
                    formStatus.type === 'success'
                      ? 'border-emerald-500/40 bg-emerald-500/10 text-[color:var(--text-secondary)]'
                      : formStatus.type === 'error'
                        ? 'border-[#f87171]/40 bg-[#f87171]/10 text-[color:var(--text-secondary)]'
                        : 'border-[color:var(--accent-border)] bg-[color:var(--accent-subtle)] text-[color:var(--text-secondary)]'
                  }`}
                >
                  <p>{t.contact.form[formStatus.type]}</p>
                  {formStatus.mailto && (
                    <a
                      href={formStatus.mailto}
                      className="mt-2 inline-flex items-center gap-1.5 rounded font-medium text-[color:var(--accent-primary)] transition-colors hover:text-[color:var(--accent-primary-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--surface)]"
                    >
                      <Mail size={15} aria-hidden="true" />
                      {t.contact.form.mailtoCta}
                    </a>
                  )}
                </div>
              )}

              <button
                type="submit"
                className="btn btn-primary group/btn w-full justify-center"
                disabled={isSubmitting}
                aria-busy={isSubmitting || undefined}
              >
                <Send
                  size={16}
                  aria-hidden="true"
                  className={`transition-transform duration-200 group-hover/btn:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover/btn:translate-x-0 ${isSubmitting ? 'animate-pulse' : ''}`}
                />
                {isSubmitting ? t.contact.form.sending : t.contact.form.submit}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
