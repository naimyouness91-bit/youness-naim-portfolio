import { CONTACT_EMAIL, CONTACT_PHONE_HREF, GITHUB_PROFILE, LINKEDIN_PROFILE, SITE_NAME } from '../data/profile'

const SITE_URL = (import.meta.env.VITE_SITE_URL || '').trim().replace(/\/+$/, '')

const LOCALE_BY_LANG = {
  fr: 'fr_FR',
  en: 'en_US',
  ar: 'ar_MA',
  zgh: 'zgh_MA',
}

const OG_LOCALE_ALTERNATES = ['fr_FR', 'en_US', 'ar_MA']

function upsertMeta(selector, attributes, content) {
  if (typeof document === 'undefined') return
  let el = document.head.querySelector(selector)
  if (!el) {
    el = document.createElement('meta')
    for (const [key, value] of Object.entries(attributes)) {
      el.setAttribute(key, value)
    }
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertLink(rel, href, extra = {}) {
  if (typeof document === 'undefined') return
  const extraEntries = Object.entries(extra)
  let selector = `link[rel="${rel}"]`
  for (const [key, value] of extraEntries) {
    selector += `[${key}="${value}"]`
  }
  let el = document.head.querySelector(selector)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    for (const [key, value] of Object.entries(extra)) {
      el.setAttribute(key, value)
    }
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

function removeMeta(selector) {
  const el = typeof document !== 'undefined' ? document.head.querySelector(selector) : null
  if (el) el.remove()
}

function absoluteUrl(path = '/') {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`
  if (!SITE_URL) return normalizedPath
  return `${SITE_URL}${normalizedPath}`
}

function buildPersonJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: SITE_NAME,
    jobTitle: 'Junior Full Stack Developer',
    email: `mailto:${CONTACT_EMAIL}`,
    telephone: CONTACT_PHONE_HREF.replace('tel:', ''),
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Tit Mellil',
      addressRegion: 'Casablanca-Settat',
      addressCountry: 'MA',
    },
    alumniOf: {
      '@type': 'EducationalOrganization',
      name: 'ISTA NTIC Sidi Maarouf, Casablanca',
    },
    sameAs: [GITHUB_PROFILE, LINKEDIN_PROFILE],
    knowsAbout: [
      'React.js',
      'Laravel',
      'Node.js',
      'Express.js',
      'MySQL',
      'JavaScript',
      'PHP',
      'Full Stack Development',
    ],
  }

  if (SITE_URL) {
    data.url = `${SITE_URL}/`
    data.image = `${SITE_URL}/og-image.jpg`
  }

  return data
}

function buildWebsiteJsonLd(language, seo) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    inLanguage: language,
    description: seo.description,
  }

  if (SITE_URL) {
    data.url = `${SITE_URL}/`
  }

  return data
}

function upsertJsonLd(id, data) {
  if (typeof document === 'undefined') return
  let el = document.head.querySelector(`script[data-seo-id="${id}"]`)
  if (!el) {
    el = document.createElement('script')
    el.type = 'application/ld+json'
    el.setAttribute('data-seo-id', id)
    document.head.appendChild(el)
  }
  el.textContent = JSON.stringify(data)
}

export function applySeo({ language, seo, siteName = SITE_NAME }) {
  if (typeof document === 'undefined' || !seo) return

  const title = seo.title
  const description = seo.description
  const imageAlt = seo.imageAlt || seo.title
  const locale = LOCALE_BY_LANG[language] || 'fr_FR'
  const url = absoluteUrl('/')
  const imageUrl = absoluteUrl('/og-image.jpg')

  document.title = title

  upsertMeta('meta[name="description"]', { name: 'description' }, description)

  // Canonical / social URL tags: only emit absolute URLs when site URL is configured.
  if (SITE_URL) {
    upsertLink('canonical', url)
    upsertMeta('meta[property="og:url"]', { property: 'og:url' }, url)
    upsertMeta('meta[property="og:image"]', { property: 'og:image' }, imageUrl)
    upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image' }, imageUrl)
    upsertLink('alternate', url, { hreflang: 'x-default' })
    upsertLink('alternate', url, { hreflang: 'fr' })
    upsertLink('alternate', url, { hreflang: 'en' })
    upsertLink('alternate', url, { hreflang: 'ar' })
    upsertLink('alternate', url, { hreflang: 'zgh' })
  } else {
    const canonical = document.head.querySelector('link[rel="canonical"]')
    if (canonical) canonical.remove()
    removeMeta('meta[property="og:url"]')
    // keep image as relative/absolute path fallback
    upsertMeta('meta[property="og:image"]', { property: 'og:image' }, imageUrl)
    upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image' }, imageUrl)
    document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((el) => el.remove())
  }

  upsertMeta('meta[property="og:type"]', { property: 'og:type' }, 'website')
  upsertMeta('meta[property="og:site_name"]', { property: 'og:site_name' }, siteName)
  upsertMeta('meta[property="og:title"]', { property: 'og:title' }, title)
  upsertMeta('meta[property="og:description"]', { property: 'og:description' }, description)
  upsertMeta('meta[property="og:locale"]', { property: 'og:locale' }, locale)
  upsertMeta('meta[property="og:image:alt"]', { property: 'og:image:alt' }, imageAlt)
  upsertMeta('meta[property="og:image:type"]', { property: 'og:image:type' }, 'image/jpeg')
  // og:image dimensions reflect the actual image file (public/og-image.jpg = 960x1280)
  upsertMeta('meta[property="og:image:width"]', { property: 'og:image:width' }, '960')
  upsertMeta('meta[property="og:image:height"]', { property: 'og:image:height' }, '1280')

  // Replace locale alternates with the other supported locales (not the current one)
  document.head
    .querySelectorAll('meta[property="og:locale:alternate"]')
    .forEach((el) => el.remove())
  for (const alt of OG_LOCALE_ALTERNATES) {
    if (alt === locale) continue
    const el = document.createElement('meta')
    el.setAttribute('property', 'og:locale:alternate')
    el.setAttribute('content', alt)
    document.head.appendChild(el)
  }

  upsertMeta('meta[name="twitter:card"]', { name: 'twitter:card' }, 'summary_large_image')
  upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title' }, title)
  upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description' }, description)
  upsertMeta('meta[name="twitter:image:alt"]', { name: 'twitter:image:alt' }, imageAlt)

  upsertJsonLd('person', buildPersonJsonLd())
  upsertJsonLd('website', buildWebsiteJsonLd(language, seo))
}

export function getSiteUrl() {
  return SITE_URL
}
