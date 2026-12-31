import { useLanguage } from '../context/LanguageContext'

const LANGUAGE_OPTIONS = [
  { code: 'fr', name: 'Français' },
  { code: 'en', name: 'English' },
  { code: 'ar', name: 'العربية' },
  { code: 'zgh', name: 'ⵜⴰⵎⴰⵣⵉⵖⵜ' },
]

export default function LanguageSwitcher({ className = '' }) {
  const { language, setLanguage, t } = useLanguage()

  return (
    <div
      role="group"
      aria-label={t.nav.languageSwitcher}
      className={`inline-flex max-w-full flex-wrap items-center gap-0.5 rounded-md border border-[color:var(--border-subtle)] bg-[color:var(--surface)]/80 p-0.5 backdrop-blur-sm ${className}`}
    >
      {LANGUAGE_OPTIONS.map((option) => {
        const isActive = language === option.code

        return (
          <button
            key={option.code}
            type="button"
            lang={option.code}
            title={option.name}
            aria-label={option.name}
            aria-pressed={isActive}
            onClick={() => setLanguage(option.code)}
            className={`whitespace-nowrap rounded px-1.5 py-1 text-[11px] font-semibold leading-none transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--bg-primary)] ${
              isActive
                ? 'bg-[color:var(--accent-primary)] text-[color:var(--accent-on-primary)]'
                : 'text-[color:var(--text-muted)] hover:text-[color:var(--text-primary)] hover:bg-[color:var(--surface-hover)]'
            }`}
          >
            {option.name}
          </button>
        )
      })}
    </div>
  )
}
