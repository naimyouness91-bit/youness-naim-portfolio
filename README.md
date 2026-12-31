# Youness Naim ? Portfolio

Personal portfolio website for **Youness Naim** (Junior Full Stack Developer), built as a single-page React application.

The site presents profile, skills, projects, experience, education, and contact information, with multilingual support and a dark/light theme.

## Tech stack

- **React 19** (UI)
- **Vite** (dev server / build)
- **Tailwind CSS v4** (styling, via `@tailwindcss/vite`)
- **lucide-react** (icons)
- **ESLint** (linting)

## Main features

- Single-page portfolio sections: Hero, About, Skills, Projects, Experience, Education, Contact, Footer
- Multilingual UI: **French (FR)**, **English (EN)**, **Arabic (AR)**, **Tamazight / Tifinagh (ZGH)**
- RTL layout support for Arabic (`dir="rtl"` / logical layout behavior)
- Dark / light theme toggle with persistence (`localStorage`)
- Language preference persistence (`localStorage`)
- Responsive layout (mobile / tablet / desktop)
- Accessible mobile navigation (dialog semantics when open, keyboard/focus handling, Escape/overlay close)
- Contact form with client-side validation and localized status messages
- Contact form submission via configurable endpoint (`VITE_CONTACT_ENDPOINT`); when not configured, the form shows a direct mailto fallback (no fake success)
- Project cards with conditional GitHub/demo links (shown only when a URL exists)
- Project image lightbox with keyboard support, focus handling, and localized labels
- CV download link
- SEO basics: metadata, Open Graph/Twitter tags, canonical URL handling, `robots.txt`, `sitemap.xml`, and JSON-LD (Person/WebSite) based on existing portfolio information

## Supported languages

| Code | Language |
|---|---|
| `fr` | Fran?ais |
| `en` | English |
| `ar` | ??????? (RTL) |
| `zgh` | ???????? (Tamazight) |

## Project structure

```text
.
??? .github/workflows/      # CI workflow (lint + build)
??? public/                 # Static assets (CV, favicon, OG image, robots, sitemap, project images)
??? src/
?   ??? assets/             # Bundled images (profile, QR codes)
?   ??? components/         # Reusable UI components (Navbar, Footer, toggles, error boundary)
?   ??? context/            # Language/theme contexts and providers
?   ??? data/               # Structured content/config (profile, projects, skills, experience, education, translations)
?   ??? sections/           # Page sections (Hero, About, Skills, Projects, Experience, Education, Contact)
?   ??? utils/              # Small utilities (SEO metadata/JSON-LD helper)
?   ??? App.jsx             # App composition
?   ??? main.jsx            # Entry point
?   ??? index.css           # Global styles / design tokens
??? .env.example            # Environment variable template
??? index.html              # HTML template (includes SEO/social metadata placeholders)
??? vite.config.js          # Vite configuration
??? package.json
```

## Getting started

### Prerequisites

- Node.js 20+ (recommended)
- npm

### Install

```bash
npm install
```

### Run in development

```bash
npm run dev
```

## Scripts

```bash
npm run dev      # Start Vite dev server
npm run lint     # Run ESLint
npm run build    # Create production build (dist/)
npm run preview  # Preview the production build locally
```

## Environment variables

Copy `.env.example` to `.env` for local configuration:

```bash
# Windows PowerShell
Copy-Item .env.example .env
```

Available variables:

- `VITE_SITE_URL`
  - Public canonical site URL (absolute URL, no trailing slash), e.g. `https://your-domain.example`
  - Used for SEO/canonical/Open Graph/Twitter URL metadata and build-time URL replacement in `index.html`
  - If empty, canonical/absolute social URL tags are not fully emitted by runtime SEO logic

- `VITE_CONTACT_ENDPOINT`
  - Contact form submission endpoint (recommended: a Formspree form endpoint, e.g. `https://formspree.io/f/xxxxxxx`)
  - If empty, the contact form does **not** pretend to send; it shows a not-configured message and a mailto fallback
  - Do not put private secrets in frontend `VITE_*` variables (they are exposed to the client bundle)

## Contact form configuration (Formspree example)

1. Create a form in Formspree.
2. Copy the form endpoint URL.
3. Set `VITE_CONTACT_ENDPOINT` in your local `.env` or hosting environment variables.
4. Redeploy/rebuild (Vite injects `VITE_*` values at build time).
5. Test a real submission after deployment (success and error cases).

## Build for production

```bash
npm run build
```

The production output is generated in `dist/`.

To preview it locally:

```bash
npm run preview
```

## Deployment

This is a static Vite/React site and can be deployed to platforms such as Vercel, Netlify, or any static hosting provider.

General steps:

1. Push the repository to GitHub.
2. Create a new project on your hosting platform.
3. Configure build settings:
   - Install command: `npm install`
   - Build command: `npm run build`
   - Output directory: `dist`
4. Set environment variables (especially `VITE_SITE_URL`, and `VITE_CONTACT_ENDPOINT` if the contact form should send).
5. Deploy.

For Vercel, `.env.production` contains the production site URL used in this repository configuration. Hosting-platform environment variables should still be reviewed before deployment.

## Quality checks

- ESLint is configured (`npm run lint`).
- A GitHub Actions CI workflow runs lint and build on push/pull requests.
- No automated test script is currently configured in `package.json`.

## Notes / limitations

- This is a client-rendered SPA (no SSR/prerender). SEO metadata is present, but non-default language metadata/JSON-LD updates depend on client-side JavaScript.
- The portfolio uses one URL for all languages (no per-language routes).
- The contact form requires a real configured endpoint and manual end-to-end testing before claiming it works.

## Author

Youness Naim
- GitHub: https://github.com/naimyouness91-bit
- LinkedIn: https://www.linkedin.com/in/naim-youness-86807b35a/
