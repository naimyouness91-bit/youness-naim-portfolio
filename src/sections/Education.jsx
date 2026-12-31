import { useEffect, useRef, useState } from 'react'
import { CalendarDays, GraduationCap, Landmark } from 'lucide-react'
import { EDUCATION } from '../data/education'
import { useLanguage } from '../context/LanguageContext'

const REVEAL_BASE = 'transition-all duration-500 ease-out will-change-transform'
const revealState = (isVisible) =>
  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'

export default function Education() {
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
    <section id="education" className="section-spacing relative" ref={sectionRef}>
      <div className="container">
        <div className={`${REVEAL_BASE} ${revealState(isVisible)}`}>
          <span className="text-sm font-medium uppercase tracking-wide text-[color:var(--accent-primary)]">
            {t.education.eyebrow}
          </span>
          <h2 className="mt-4 font-semibold tracking-tight text-[color:var(--text-primary)]">
            {t.education.title}
          </h2>
        </div>

        <div className="mt-10">
          {EDUCATION.map((item, index) => {
            const isLast = index === EDUCATION.length - 1
            const titleId = `education-${item.id}-title`

            return (
              <div
                key={item.id}
                className={`relative ${REVEAL_BASE} ${revealState(isVisible)}`}
                style={{ transitionDelay: `${index * 75}ms` }}
              >
                <div className="flex flex-col gap-6 md:flex-row md:items-start md:gap-0">
                  <div className="md:w-44 md:flex-shrink-0 md:pe-8">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[color:var(--accent-border)] bg-[color:var(--accent-subtle)] px-3 py-1 text-sm font-medium text-[color:var(--accent-primary)]">
                      <CalendarDays size={15} aria-hidden="true" />
                      {item.period}
                    </span>
                  </div>

                  <div className={`relative flex-1 md:ps-8 ${isLast ? '' : 'pb-10'}`}>
                    {!isLast && (
                      <span
                        className="absolute start-0 top-3 bottom-0 hidden w-px bg-gradient-to-b from-[color:var(--accent-primary)]/50 via-[color:var(--border-subtle)] to-transparent md:block"
                        aria-hidden="true"
                      />
                    )}
                    <span
                      className="absolute start-0 top-3 hidden h-3 w-3 -translate-x-1/2 rounded-full border-2 border-[color:var(--accent-primary)] bg-[color:var(--bg-primary)] rtl:translate-x-1/2 md:block"
                      aria-hidden="true"
                    />

                    <article
                      aria-labelledby={titleId}
                      className="card group relative overflow-hidden transition-all duration-300 ease-out will-change-transform hover:-translate-y-1 hover:border-[color:var(--border-hover)] hover:shadow-[0_22px_55px_-26px_var(--accent-border)] motion-reduce:hover:translate-y-0"
                    >
                      <span
                        className="pointer-events-none absolute inset-x-0 top-0 h-px scale-x-0 bg-gradient-to-r from-transparent via-[color:var(--accent-primary)]/70 to-transparent transition-transform duration-300 ease-out group-hover:scale-x-100 motion-reduce:transition-none motion-reduce:group-hover:scale-x-0"
                        aria-hidden="true"
                      />

                      <div className="flex items-start gap-3">
                        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[color:var(--accent-border)] bg-[color:var(--accent-subtle)] text-[color:var(--accent-primary)] transition-colors duration-300 group-hover:bg-[color:var(--accent-primary)] group-hover:text-[color:var(--accent-on-primary)]">
                          <GraduationCap size={20} aria-hidden="true" />
                        </span>

                        <div className="min-w-0">
                          <h3
                            id={titleId}
                            className="text-pretty text-lg font-semibold text-[color:var(--text-primary)] sm:text-xl"
                          >
                            {localize(item.diploma)}
                          </h3>
                          <p className="mt-1.5 inline-flex items-center gap-2 text-base text-[color:var(--text-secondary)]">
                            <Landmark
                              size={15}
                              aria-hidden="true"
                              className="shrink-0 opacity-70"
                            />
                            <span className="text-pretty">{item.institution}</span>
                          </p>
                        </div>
                      </div>
                    </article>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
