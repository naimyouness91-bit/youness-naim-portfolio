import { useEffect, useMemo, useState } from 'react'
import { translations } from '../data/translations'
import { LanguageContext } from './LanguageContext'
import { applySeo } from '../utils/seo'

const STORAGE_KEY = 'portfolio-language'
const SUPPORTED_LANGUAGES = ['fr', 'en', 'ar', 'zgh']
const DEFAULT_LANGUAGE = 'fr'
const RTL_LANGUAGES = ['ar']

function readStoredLanguage() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (SUPPORTED_LANGUAGES.includes(stored)) {
      return stored
    }
  } catch {
    // localStorage unavailable (private mode, blocked context, ...)
  }

  return DEFAULT_LANGUAGE
}

export default function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(readStoredLanguage)

  useEffect(() => {
    const dir = RTL_LANGUAGES.includes(language) ? 'rtl' : 'ltr'
    document.documentElement.lang = language
    document.documentElement.dir = dir

    try {
      window.localStorage.setItem(STORAGE_KEY, language)
    } catch {
      // localStorage unavailable (private mode, blocked context, ...)
    }

    const active = translations[language] || translations[DEFAULT_LANGUAGE]
    if (active?.seo) {
      applySeo({ language, seo: active.seo })
    }
  }, [language])

  const value = useMemo(() => {
    const t = translations[language]
    const dir = RTL_LANGUAGES.includes(language) ? 'rtl' : 'ltr'
    const isRtl = dir === 'rtl'

    const localize = (entry) => {
      if (typeof entry === 'string') {
        return entry
      }

      return entry[language] ?? entry[DEFAULT_LANGUAGE]
    }

    return { language, setLanguage, t, localize, dir, isRtl }
  }, [language])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
