import { getRelativeLocaleUrl } from 'astro:i18n'

/** Keep in sync with `i18n.locales` in astro.config.mjs. */
export const LOCALES = ['en', 'de'] as const
export type Locale = (typeof LOCALES)[number]
export const DEFAULT_LOCALE: Locale = 'en'

/** A string in every locale. Project and legal copy use the same shape. */
export type Localized<T = string> = Record<Locale, T>

/** The pages every locale has, by their path below the locale root. */
export const PAGES = { home: '', imprint: 'imprint', privacy: 'privacy' } as const
export type Page = keyof typeof PAGES

/** A fixed page by its key, or any other page by its path below the locale
 * root, such as a project's. */
export type PageRef = Page | { path: string }

/** `projects/kontura`: where a project's own page lives. */
export const projectPage = (id: string): PageRef => ({ path: `projects/${id}` })

export const pagePath = (page: PageRef): string =>
  typeof page === 'string' ? PAGES[page] : page.path

/** `/`, `/imprint/`, `/de/`, `/de/imprint/`: the default locale has no prefix. */
export const pageHref = (locale: Locale, page: PageRef): string =>
  getRelativeLocaleUrl(locale, pagePath(page))

/** `getStaticPaths` for a page under `src/pages/[...locale]/`. */
export function localePaths() {
  return LOCALES.map((locale) => ({
    params: { locale: locale === DEFAULT_LOCALE ? undefined : locale },
  }))
}

/** `Astro.currentLocale`, which Astro reads from the URL, as a `Locale`. */
export const toLocale = (current: string | undefined): Locale =>
  LOCALES.find((locale) => locale === current) ?? DEFAULT_LOCALE

export const UI = {
  en: {
    siteDescription:
      'I’m Florian van der Galiën, a software developer in Bayreuth. My side projects include an invoicing app, a daycare pinboard and a video course on AI agents.',
    shareImageAlt:
      'Florian van der Galiën at his desk beside “Things I build after hours.” and stickers for Beyond The Vibe, kontura and Kibo.',
    jobTitle: 'Software developer',
    kicker: 'Projects by Florian van der Galiën',
    headline: 'Things I build after hours.',
    skipToContent: 'Skip to content',
    aboutLink: 'About me',
    letterTitle: 'After hours.',
    letterIntro:
      'Hi, I’m Florian, a software developer in Bayreuth. Sometimes I’m still at my desk in the evening because there’s a question I can’t shake.',
    letterProjects:
      'How do you get a lost mitten back to the right family at daycare? How much of an invoice can you trust an AI agent to draft? Sometimes a question turns into an app. Sometimes it turns into a whole video course.',
    letterLink: 'Read my blog on flori.dev',
    socials: 'Social profiles',
    aboutText:
      'Curious who builds all this? My blog and everything about me live somewhere else.',
    portraitAlt: 'Florian van der Galiën',
    language: 'Language',
    imprint: 'Imprint',
    privacy: 'Privacy policy',
    legalKicker: 'Legal',
    projectMore: 'Behind the scenes',
    allProjects: 'All projects',
    whatItIs: 'What it is',
    stack: 'Stack',
    facts: 'Facts',
    underTheHood: 'Under the hood',
    screenshots: 'Screenshots',
    sourceCode: 'Source code',
  },
  de: {
    siteDescription:
      'Ich bin Florian van der Galiën, Softwareentwickler aus Bayreuth. Hier zeige ich meine Rechnungs-App, eine Kita-Pinnwand und einen Videokurs über KI-Agenten.',
    shareImageAlt:
      'Florian van der Galiën am Schreibtisch neben „Was ich nach Feierabend baue.“ und den Stickern von Beyond The Vibe, kontura und Kibo.',
    jobTitle: 'Softwareentwickler',
    kicker: 'Projekte von Florian van der Galiën',
    headline: 'Was ich nach Feierabend baue.',
    skipToContent: 'Zum Inhalt springen',
    aboutLink: 'Über mich',
    letterTitle: 'Nach Feierabend.',
    letterIntro:
      'Hi, ich bin Florian, Softwareentwickler aus Bayreuth. Abends sitze ich manchmal noch am Schreibtisch, weil mir eine Frage nicht aus dem Kopf geht.',
    letterProjects:
      'Wie finden verlorene Handschuhe in der Kita wieder zu ihren Besitzern? Was kann ich einem KI-Agenten beim Schreiben einer Rechnung überlassen? Manchmal wird aus so einer Frage eine App. Manchmal ein ganzer Videokurs.',
    letterLink: 'Weiterlesen auf flori.dev',
    socials: 'Soziale Netzwerke',
    aboutText:
      'Neugierig, wer das alles baut? Mein Blog und alles über mich liegen woanders.',
    portraitAlt: 'Florian van der Galiën',
    language: 'Sprache',
    imprint: 'Impressum',
    privacy: 'Datenschutz',
    legalKicker: 'Rechtliches',
    projectMore: 'Hinter den Kulissen',
    allProjects: 'Alle Projekte',
    whatItIs: 'Worum es geht',
    stack: 'Stack',
    facts: 'Fakten',
    underTheHood: 'Unter der Haube',
    screenshots: 'Screenshots',
    sourceCode: 'Quellcode',
  },
} as const satisfies Localized<Record<string, string>>
