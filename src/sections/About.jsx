import { useEffect, useRef, useState } from 'react'
import { CalendarDays, GraduationCap, Landmark, MapPin, UserRound } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

const INFO_ITEMS = [
  {
    key: 'location',
    icon: MapPin,
    value: 'Tit Mellil, Casablanca',
  },
  {
    key: 'formation',
    icon: GraduationCap,
    value: {
      fr: 'Diplôme de Technicien Spécialisé en Développement Digital – Full Stack',
      en: 'Specialized Technician Diploma in Digital Development – Full Stack',
      ar: 'دبلوم تقني متخصص في التطوير الرقمي – Full Stack',
      zgh: 'ⴰⴷⵉⴱⵍⵓⵎ ⵏ ⵓⵎⵙⵙⵏⴰⵏ ⴰⵎⵥⵍⴰⵢ ⴳ ⵓⵙⵏⴼⵍⵓⵍ ⴰⵎⵙⵉⴹⵏ – Full Stack',
    },
  },
  {
    key: 'institution',
    icon: Landmark,
    value: 'OFPPT – CFPMS Tit Mellil – Casablanca',
  },
  {
    key: 'period',
    icon: CalendarDays,
    value: '2024 - 2026',
  },
]

const REVEAL_BASE = 'transition-all duration-500 ease-out will-change-transform'
const revealState = (isVisible) =>
  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'

export default function About() {
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === 'undefined') return true
    return (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    )
  })
  const sectionRef = useRef(null)
  const { t, localize } = useLanguage()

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

  return (
    <section id="about" className="section-spacing relative" ref={sectionRef}>
      <div className="container">
        <div className={`${REVEAL_BASE} ${revealState(isVisible)}`}>
          <span className="text-sm font-medium uppercase tracking-wide text-[color:var(--accent-primary)]">
            {t.about.eyebrow}
          </span>
          <h2 className="mt-4 max-w-2xl text-pretty font-semibold tracking-tight text-[color:var(--text-primary)]">
            {t.about.title}
          </h2>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2 md:gap-12 lg:gap-16">
          <div
            className={`space-y-6 ${REVEAL_BASE} delay-75 ${revealState(isVisible)}`}
          >
            <p className="text-pretty text-lg leading-relaxed text-[color:var(--text-secondary)]">
              {t.about.paragraph1}
            </p>
            <p className="text-pretty text-lg leading-relaxed text-[color:var(--text-secondary)]">
              {t.about.paragraph2}
            </p>
          </div>

          <div className={`${REVEAL_BASE} delay-150 ${revealState(isVisible)}`}>
            <div className="card group relative h-full overflow-hidden transition-all duration-300 ease-out will-change-transform hover:-translate-y-1 hover:border-[color:var(--border-hover)] hover:shadow-[0_22px_55px_-26px_var(--accent-border)] motion-reduce:hover:translate-y-0">
              <span
                className="pointer-events-none absolute inset-x-0 top-0 h-px scale-x-0 bg-gradient-to-r from-transparent via-[color:var(--accent-primary)]/70 to-transparent transition-transform duration-300 ease-out group-hover:scale-x-100 motion-reduce:transition-none motion-reduce:group-hover:scale-x-0"
                aria-hidden="true"
              />

              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[color:var(--accent-border)] bg-[color:var(--accent-subtle)] text-[color:var(--accent-primary)] transition-colors duration-300 group-hover:bg-[color:var(--accent-primary)] group-hover:text-[color:var(--accent-on-primary)]">
                  <UserRound size={20} aria-hidden="true" />
                </span>
                <h3 className="text-lg font-semibold text-[color:var(--text-primary)]">
                  {t.about.infoTitle}
                </h3>
              </div>

              <dl className="mt-6 space-y-5">
                {INFO_ITEMS.map((item) => {
                  const Icon = item.icon
                  return (
                    <div key={item.key} className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[color:var(--border-subtle)] bg-[color:var(--surface-hover)] text-[color:var(--accent-primary)]">
                        <Icon size={16} aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <dt className="text-sm font-medium text-[color:var(--text-muted)]">
                          {t.about.info[item.key]}
                        </dt>
                        <dd className="mt-0.5 text-pretty text-base text-[color:var(--text-secondary)]">
                          {localize(item.value)}
                        </dd>
                      </div>
                    </div>
                  )
                })}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
