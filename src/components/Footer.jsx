import { Mail, MapPin, Phone } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import githubQrCode from '../assets/github-qr-code.png'
import linkedinQrCode from '../assets/linkedin-qr-code.png'
import {
  CONTACT_EMAIL,
  CONTACT_LOCATION,
  CONTACT_PHONE,
  CONTACT_PHONE_HREF,
  CV_PATH,
  GITHUB_PROFILE,
  LINKEDIN_PROFILE,
  NAV_LINK_IDS,
  SITE_NAME,
} from '../data/profile'

const CONTACT_LINKS = [
  {
    id: 'email',
    label: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
    icon: Mail,
  },
  {
    id: 'phone',
    label: CONTACT_PHONE,
    href: CONTACT_PHONE_HREF,
    icon: Phone,
  },
  {
    id: 'location',
    label: CONTACT_LOCATION,
    href: null,
    icon: MapPin,
  },
]

const CONTACT_ARIA = {
  email: 'emailAria',
  phone: 'phoneAria',
}

const SOCIAL_QR_CODES = [
  {
    id: 'github',
    labelKey: 'github',
    ariaKey: 'githubAria',
    altKey: 'githubQrAlt',
    href: GITHUB_PROFILE,
    image: githubQrCode,
    imageWidth: 1189,
    imageHeight: 1189,
  },
  {
    id: 'linkedin',
    labelKey: 'linkedin',
    ariaKey: 'linkedinAria',
    altKey: 'linkedinQrAlt',
    href: LINKEDIN_PROFILE,
    image: linkedinQrCode,
    imageWidth: 1170,
    imageHeight: 1170,
  },
]

const FOCUS_RING =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--bg-secondary)]'

export default function Footer() {
  const { t } = useLanguage()
  const currentYear = new Date().getFullYear()

  const navLinks = NAV_LINK_IDS.map((id) => ({
    href: `#${id}`,
    label: t.nav.links[id],
  }))

  const rights = t.footer.rights.replace('{year}', currentYear)

  return (
    <footer className="border-t border-subtle bg-[color:var(--bg-secondary)]">
      <div className="container section-spacing">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-1">
            <a
              href="#home"
              className={`rounded-md text-2xl font-semibold text-primary transition-colors hover:text-[color:var(--accent-primary)] ${FOCUS_RING}`}
            >
              {SITE_NAME}
            </a>
            <p className="mt-1 font-medium text-accent">{t.footer.role}</p>
            <p className="mt-4 max-w-sm text-sm text-muted">{t.footer.tagline}</p>

            <div className="mt-5 grid max-w-[15rem] grid-cols-2 gap-3">
              {SOCIAL_QR_CODES.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.footer[social.ariaKey]}
                  className={`group block overflow-hidden rounded-lg border border-black/5 bg-white p-1.5 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[color:var(--accent-primary)]/40 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${FOCUS_RING}`}
                >
                  <img
                    src={social.image}
                    alt={t.footer[social.altKey]}
                    width={social.imageWidth}
                    height={social.imageHeight}
                    loading="lazy"
                    decoding="async"
                    className="aspect-square w-full rounded"
                  />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              {t.footer.navigation}
            </p>
            <nav aria-label={t.nav.footerNavAria} className="mt-4">
              <ul className="space-y-2.5">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className={`rounded-md text-sm text-secondary transition-colors hover:text-[color:var(--accent-primary)] ${FOCUS_RING}`}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              {t.footer.contact}
            </p>
            <ul className="mt-4 space-y-3">
              {CONTACT_LINKS.map((item) => {
                const Icon = item.icon
                const aria = CONTACT_ARIA[item.id]
                  ? t.footer[CONTACT_ARIA[item.id]]
                  : undefined

                if (item.href) {
                  return (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        aria-label={aria}
                        className={`group inline-flex items-center gap-3 rounded-md text-sm text-secondary transition-colors hover:text-[color:var(--text-primary)] ${FOCUS_RING}`}
                      >
                        <Icon size={16} aria-hidden="true" />
                        <span>{item.label}</span>
                      </a>
                    </li>
                  )
                }

                return (
                  <li key={item.id} className="flex items-center gap-3 text-sm text-secondary">
                    <Icon size={16} aria-hidden="true" />
                    <span>{item.label}</span>
                  </li>
                )
              })}
            </ul>
            <a
              href={CV_PATH}
              download
              className="btn btn-primary mt-6 w-full sm:w-auto"
              aria-label={t.footer.downloadCv}
            >
              {t.footer.downloadCv}
            </a>
          </div>
        </div>

        <div className="mt-12 border-t border-default pt-6">
          <p className="text-center text-sm text-muted">{rights}</p>
        </div>
      </div>
    </footer>
  )
}
