import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check, FolderGit2, X } from 'lucide-react'
import { PROJECTS } from '../data/projects'
import { useLanguage } from '../context/LanguageContext'

function GithubMark(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2c-3.2.7-3.88-1.54-3.88-1.54-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5z" />
    </svg>
  )
}

const REVEAL_BASE = 'transition-all duration-500 ease-out will-change-transform'
const revealState = (isVisible) =>
  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'

export default function Projects() {
  const [isVisible, setIsVisible] = useState(false)
  const [lightbox, setLightbox] = useState({ open: false, src: '', alt: '' })
  const sectionRef = useRef(null)
  const { t, localize } = useLanguage()

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!lightbox.open) return
    const onKey = (e) => {
      if (e.key === 'Escape') setLightbox({ open: false, src: '', alt: '' })
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightbox.open])

  const closeLightbox = () => setLightbox({ open: false, src: '', alt: '' })

  return (
    <section id="projects" className="section-spacing relative" ref={sectionRef}>
      <div className="container">
        <div className={`${REVEAL_BASE} ${revealState(isVisible)}`}>
          <span className="text-sm font-medium uppercase tracking-wide text-[color:var(--accent-primary)]">
            {t.projects.eyebrow}
          </span>
          <h2 className="mt-4 font-semibold tracking-tight text-[color:var(--text-primary)]">
            {t.projects.title}
          </h2>
          <p className="mt-4 max-w-3xl text-pretty text-lg text-[color:var(--text-secondary)]">
            {t.projects.description}
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {PROJECTS.map((project, index) => {
            const title = localize(project.title)
            const titleId = `project-${project.id}-title`
            const hasLinks = Boolean(project.github || project.demo)
            const imageSrc = project.image
            const imageAlt = project.imageAlt ? localize(project.imageAlt) : title

            return (
              <article
                key={project.id}
                aria-labelledby={titleId}
                className={`card group relative flex h-full flex-col overflow-hidden transition-all duration-300 ease-out will-change-transform hover:-translate-y-1 hover:border-[color:var(--border-hover)] hover:shadow-[0_22px_55px_-26px_var(--accent-border)] motion-reduce:hover:translate-y-0 ${REVEAL_BASE} ${revealState(isVisible)}`}
                style={{ transitionDelay: `${index * 75}ms` }}
              >
                <span
                  className="pointer-events-none absolute inset-x-0 top-0 h-px scale-x-0 bg-gradient-to-r from-transparent via-[color:var(--accent-primary)]/70 to-transparent transition-transform duration-300 ease-out group-hover:scale-x-100 motion-reduce:transition-none motion-reduce:group-hover:scale-x-0"
                  aria-hidden="true"
                />

                {imageSrc && (
                  <button
                    type="button"
                    onClick={() => setLightbox({ open: true, src: imageSrc, alt: imageAlt })}
                    className="relative block w-full overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--accent-primary)]"
                    aria-label={imageAlt}
                  >
                    <div className="relative aspect-video w-full bg-[color:var(--bg-secondary)]">
                      <img
                        src={imageSrc}
                        alt={imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                      />
                    </div>
                  </button>
                )}

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-4">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[color:var(--accent-border)] bg-[color:var(--accent-subtle)] text-[color:var(--accent-primary)] transition-colors duration-300 group-hover:bg-[color:var(--accent-primary)] group-hover:text-[color:var(--accent-on-primary)]">
                      <FolderGit2 size={20} aria-hidden="true" />
                    </span>
                    <span
                      className="font-mono text-sm tabular-nums text-[color:var(--text-muted)]"
                      aria-hidden="true"
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3
                    id={titleId}
                    className="mt-5 text-pretty text-xl font-semibold text-[color:var(--text-primary)]"
                  >
                    {title}
                  </h3>
                  <p className="mt-3 text-pretty leading-relaxed text-[color:var(--text-secondary)]">
                    {localize(project.description)}
                  </p>

                  {project.features && project.features.length > 0 && (
                    <div className="mt-5">
                      <p className="text-xs font-medium uppercase tracking-wide text-[color:var(--text-muted)]">
                        {t.projects.featuresLabel}
                      </p>
                      <ul className="mt-3 space-y-2 text-sm text-[color:var(--text-secondary)]">
                        {project.features.map((feature) => (
                          <li key={feature.fr} className="flex items-start gap-2.5">
                            <Check
                              size={16}
                              aria-hidden="true"
                              className="mt-0.5 shrink-0 text-[color:var(--accent-primary)]"
                            />
                            <span className="text-pretty">{localize(feature)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="mt-auto pt-6">
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          dir="ltr"
                          className="inline-flex items-center rounded-full border border-[color:var(--border-subtle)] bg-[color:var(--bg-secondary)]/70 px-3 py-1 text-xs font-medium text-[color:var(--text-secondary)] transition-colors duration-200 group-hover:border-[color:var(--border-default)] group-hover:text-[color:var(--text-primary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {hasLinks && (
                  <div className="mt-6 flex flex-wrap gap-3 border-t border-[color:var(--border-subtle)] pt-6">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn group/github hover:border-[color:var(--accent-border)] hover:text-[color:var(--accent-primary)]"
                        aria-label={t.projects.githubAria.replace('{title}', title)}
                      >
                        <GithubMark />
                        GitHub
                        <ArrowUpRight
                          size={15}
                          aria-hidden="true"
                          className="opacity-60 transition-transform duration-200 group-hover/github:translate-x-0.5 group-hover/github:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover/github:translate-x-0 motion-reduce:group-hover/github:translate-y-0 rtl:-scale-x-100"
                        />
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary group/demo"
                        aria-label={t.projects.demoAria.replace('{title}', title)}
                      >
                        {t.projects.ctaDemo}
                        <ArrowUpRight
                          size={15}
                          aria-hidden="true"
                          className="transition-transform duration-200 group-hover/demo:translate-x-0.5 group-hover/demo:-translate-y-0.5 motion-reduce:transition-none rtl:-scale-x-100"
                        />
                      </a>
                    )}
                  </div>
                )}
              </article>
            )
          })}
        </div>
      </div>

      {lightbox.open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          role="dialog"
          aria-modal="true"
          onClick={closeLightbox}
        >
          <button
            type="button"
            onClick={closeLightbox}
            className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-black/80"
            aria-label="Close"
          >
            <X size={18} aria-hidden="true" />
          </button>
          <img
            src={lightbox.src}
            alt={lightbox.alt}
            className="max-h-[90vh] max-w-[90vw] rounded-lg object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  )
}
