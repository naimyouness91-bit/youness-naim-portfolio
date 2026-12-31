import { Component } from 'react'

const FALLBACK_COPY = {
  fr: {
    title: "Une erreur s'est produite",
    message: "Une erreur inattendue a emp?ch? l'affichage de cette section. Vous pouvez rafra?chir la page.",
    action: 'Rafra?chir la page',
  },
  en: {
    title: 'Something went wrong',
    message: 'An unexpected error prevented this section from loading. You can refresh the page.',
    action: 'Refresh page',
  },
  ar: {
    title: '??? ??? ??',
    message: '??? ??? ??? ????? ??? ??? ??? ?????. ????? ????? ??????.',
    action: '????? ??????',
  },
  zgh: {
    title: '????? ?????',
    message: '????? ????? ?? ?????????. ????? ?? ???????? ?????.',
    action: '?????? ?????',
  },
}

function getFallbackCopy() {
  if (typeof document === 'undefined') return FALLBACK_COPY.en
  const lang = document.documentElement.lang || 'en'
  return FALLBACK_COPY[lang] || FALLBACK_COPY.en
}

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, info) {
    // Keep a console trace for debugging without changing normal app behavior.
    console.error('Application error boundary caught an error:', error, info)
  }

  handleReload = () => {
    if (typeof window !== 'undefined') {
      window.location.reload()
    }
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children
    }

    const copy = getFallbackCopy()
    return (
      <div className="section-spacing">
        <div className="container">
          <div
            role="alert"
            className="card mx-auto max-w-2xl text-center"
          >
            <p className="text-sm font-medium uppercase tracking-wide text-[color:var(--accent-primary)]">
              Youness Naim
            </p>
            <h1 className="mt-4 text-2xl font-semibold tracking-tight text-[color:var(--text-primary)]">
              {copy.title}
            </h1>
            <p className="mt-4 text-[color:var(--text-secondary)]">{copy.message}</p>
            <button type="button" className="btn btn-primary mt-6" onClick={this.handleReload}>
              {copy.action}
            </button>
          </div>
        </div>
      </div>
    )
  }
}
