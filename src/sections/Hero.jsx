import { useEffect, useState } from 'react'
import { ArrowRight, Download, Mail } from 'lucide-react'
import profileImg from '../assets/profile.jpg'
import { TECH_ICONS } from '../data/techIcons'
import { useLanguage } from '../context/LanguageContext'
import { CV_PATH, SITE_NAME } from '../data/profile'

const TECH_STACK = [
  'React.js',
  'Laravel',
  'Node.js',
  'Express.js',
  'MySQL',
]

const REVEAL_BASE = 'transition-all duration-500 ease-out will-change-transform'
const revealState = (isVisible) =>
  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'

export default function Hero() {
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === 'undefined') return true
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })
  const { t } = useLanguage()

  useEffect(() => {
    if (isVisible) return
    const animationFrame = requestAnimationFrame(() => setIsVisible(true))
    return () => cancelAnimationFrame(animationFrame)
  }, [isVisible])

  return (
    <section id="home" className="section-spacing relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-x-0 top-0 h-[32rem] bg-[radial-gradient(ellipse_at_top,var(--accent-subtle),transparent_70%)] opacity-60" />
        <div className="absolute left-1/2 top-1/2 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(circle,var(--accent-subtle),transparent_70%)] opacity-40" />
      </div>

      <div className="container relative z-10 grid items-center gap-12 md:grid-cols-2 md:gap-16">
        <div className="flex flex-col">
          <div className={`${REVEAL_BASE} ${revealState(isVisible)}`}>
            <span className="inline-flex items-center gap-2 rounded-full border border-[color:var(--accent-border)] bg-[color:var(--accent-subtle)] px-3 py-1 text-xs font-medium uppercase tracking-wide text-[color:var(--accent-primary)] shadow-sm backdrop-blur-sm">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[color:var(--accent-primary)]"
                aria-hidden="true"
              />
              {t.hero.badge}
            </span>
          </div>

          <h1
            className={`mt-6 bg-[linear-gradient(115deg,var(--text-primary)_35%,var(--accent-primary))] bg-clip-text font-semibold tracking-tight text-transparent ${REVEAL_BASE} delay-75 ${revealState(isVisible)}`}
          >
            {SITE_NAME}
          </h1>

          <p
            className={`mt-5 max-w-xl text-pretty text-lg leading-relaxed text-[color:var(--text-secondary)] md:text-xl ${REVEAL_BASE} delay-150 ${revealState(isVisible)}`}
          >
            {t.hero.description}
          </p>

          <ul
            aria-label={t.skills.eyebrow}
            className={`mt-7 flex flex-wrap items-center gap-2.5 text-sm ${REVEAL_BASE} delay-200 ${revealState(isVisible)}`}
          >
            {TECH_STACK.map((name) => {
              const icon = TECH_ICONS[name]
              return (
                <li
                  key={name}
                  dir="ltr"
                  className="group inline-flex items-center gap-2 rounded-full border border-[color:var(--border-subtle)] bg-[color:var(--surface)]/80 px-3 py-1.5 font-medium text-[color:var(--text-secondary)] backdrop-blur-sm transition-colors duration-200 hover:border-[color:var(--accent-border)] hover:text-[color:var(--text-primary)]"
                >
                  {icon?.path && (
                    <svg
                      viewBox="0 0 24 24"
                      width={16}
                      height={16}
                      fill={icon.color ?? 'currentColor'}
                      aria-hidden="true"
                      focusable="false"
                      className="shrink-0"
                    >
                      <path d={icon.path} />
                    </svg>
                  )}
                  {name}
                </li>
              )
            })}
          </ul>

          <div
            className={`mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center ${REVEAL_BASE} delay-300 ${revealState(isVisible)}`}
          >
            <a
              href="#projects"
              className="btn btn-primary group justify-center shadow-[0_10px_30px_-12px_var(--accent-border)] hover:shadow-[0_14px_36px_-12px_var(--accent-border)] sm:justify-start"
            >
              {t.hero.ctaProjects}
              <ArrowRight
                size={18}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 rtl:rotate-180"
              />
            </a>
            <a
              href="#contact"
              className="btn group justify-center hover:border-[color:var(--accent-border)] hover:text-[color:var(--accent-primary)] sm:justify-start"
            >
              <Mail size={18} aria-hidden="true" className="shrink-0" />
              {t.nav.links.contact}
            </a>
            <a
              href={CV_PATH}
              download
              className="btn btn-ghost group justify-center hover:border-transparent hover:bg-[color:var(--accent-subtle)] hover:text-[color:var(--accent-primary)] sm:justify-start"
            >
              <Download
                size={18}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0"
              />
              {t.hero.ctaCv}
            </a>
          </div>
        </div>

        <div
          className={`relative order-first md:order-last ${REVEAL_BASE} delay-300 ${revealState(isVisible)}`}
        >
          <div className="relative mx-auto flex max-w-xs items-center justify-center sm:max-w-sm md:max-w-md">
            <div className="absolute -inset-8 rounded-[2.5rem] bg-[radial-gradient(circle,rgba(167,139,250,0.16),transparent_70%)] blur-2xl" />

            <div className="relative w-full rounded-3xl bg-[linear-gradient(135deg,var(--accent-border),transparent_45%,var(--accent-border))] p-px shadow-[0_24px_70px_-20px_rgba(124,58,237,0.45)]">
              <div className="overflow-hidden rounded-[calc(1.5rem-1px)] border border-[color:var(--border-default)] bg-[color:var(--surface)]/90 p-1.5 backdrop-blur-sm">
                <div className="group relative aspect-[4/5] overflow-hidden rounded-[1.1rem]">
                  <img
                    src={profileImg}
                    alt={t.hero.imageAlt}
                    width={960}
                    height={1280}
                    decoding="async"
                    fetchPriority="high"
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    loading="eager"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[color:var(--bg-primary)]/35 via-transparent to-transparent" />
                  <div className="pointer-events-none absolute inset-0 rounded-[1.1rem] ring-1 ring-inset ring-white/5" />
                </div>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[color:var(--accent-primary)]/40 to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        className="absolute inset-x-0 bottom-0 -z-10 h-px bg-gradient-to-r from-transparent via-[color:var(--border-subtle)] to-transparent opacity-40"
        aria-hidden="true"
      />
    </section>
  )
}
