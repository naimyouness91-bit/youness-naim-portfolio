import { useEffect, useRef, useState } from 'react'
import { SKILL_CATEGORIES } from '../data/skills'
import { TECH_ICONS } from '../data/techIcons'
import { useLanguage } from '../context/LanguageContext'

const REVEAL_BASE = 'transition-all duration-500 ease-out will-change-transform'
const revealState = (isVisible) =>
  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'

export default function Skills() {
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
      { threshold: 0.12, rootMargin: '0px 0px -50px 0px' }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [isVisible])

  return (
    <section id="skills" className="section-spacing relative" ref={sectionRef}>
      <div className="container">
        <div className={`${REVEAL_BASE} ${revealState(isVisible)}`}>
          <span className="text-sm font-medium uppercase tracking-wide text-[color:var(--accent-primary)]">
            {t.skills.eyebrow}
          </span>
          <h2 className="mt-4 font-semibold tracking-tight text-[color:var(--text-primary)]">
            {t.skills.title}
          </h2>
          <p className="mt-4 max-w-3xl text-pretty text-lg text-[color:var(--text-secondary)]">
            {t.skills.description}
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, index) => {
            const Icon = category.icon
            const titleId = `skill-category-${category.id}-title`
            return (
              <article
                key={category.id}
                aria-labelledby={titleId}
                className={`card group relative flex h-full flex-col overflow-hidden ${REVEAL_BASE} hover:-translate-y-1 hover:border-[color:var(--border-hover)] hover:shadow-[0_22px_55px_-26px_var(--accent-border)] motion-reduce:hover:translate-y-0 ${revealState(isVisible)}`}
                style={{ transitionDelay: `${index * 75}ms` }}
              >
                <span
                  className="pointer-events-none absolute inset-x-0 top-0 h-px scale-x-0 bg-gradient-to-r from-transparent via-[color:var(--accent-primary)]/70 to-transparent transition-transform duration-300 ease-out group-hover:scale-x-100 motion-reduce:transition-none motion-reduce:group-hover:scale-x-0"
                  aria-hidden="true"
                />

                <div className="flex items-center gap-3">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[color:var(--accent-border)] bg-[color:var(--accent-subtle)] text-[color:var(--accent-primary)] transition-colors duration-300 group-hover:bg-[color:var(--accent-primary)] group-hover:text-[color:var(--accent-on-primary)]">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <h3
                    id={titleId}
                    className="text-lg font-semibold text-[color:var(--text-primary)]"
                  >
                    {localize(category.title)}
                  </h3>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {category.skills.map((skill) => {
                    const label = localize(skill)
                    const iconKey = typeof skill === 'string' ? skill : skill.fr
                    const tech = TECH_ICONS[iconKey]
                    const ConceptIcon = tech?.Icon
                    return (
                      <span
                        key={iconKey}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[color:var(--border-subtle)] bg-[color:var(--bg-secondary)]/70 px-3 py-1 text-sm font-medium text-[color:var(--text-secondary)] transition-colors duration-200 hover:border-[color:var(--accent-border)] hover:text-[color:var(--accent-primary)]"
                      >
                        {tech?.path && (
                          <svg
                            viewBox="0 0 24 24"
                            width={16}
                            height={16}
                            fill={tech.color ?? 'currentColor'}
                            aria-hidden="true"
                            focusable="false"
                            className="shrink-0"
                          >
                            <path d={tech.path} />
                          </svg>
                        )}
                        {ConceptIcon && (
                          <ConceptIcon
                            size={16}
                            aria-hidden="true"
                            className="shrink-0"
                          />
                        )}
                        {label}
                      </span>
                    )
                  })}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
