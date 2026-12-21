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

/** `/`, `/imprint/`, `/de/`, `/de/imprint/`: the default locale has no prefix. */
export const pageHref = (locale: Locale, page: Page): string =>
  getRelativeLocaleUrl(locale, PAGES[page])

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
      'Side projects by Florian van der Galiën: a video course, an invoicing app and a pinboard for daycare centers.',
    kicker: 'Projects by Florian van der Galiën',
    headline: 'Things I build after hours.',
    skipToContent: 'Skip to content',
    aboutLink: 'About me',
    aboutText:
      'Curious who builds all this? My blog and everything about me live somewhere else.',
    portraitAlt: 'Florian van der Galiën',
    language: 'Language',
    imprint: 'Imprint',
    privacy: 'Privacy policy',
    legalKicker: 'Legal',
  },
  de: {
    siteDescription:
      'Nebenprojekte von Florian van der Galiën: ein Videokurs, eine Rechnungs-App und eine Pinnwand für Kitas.',
    kicker: 'Projekte von Florian van der Galiën',
    headline: 'Was ich nach Feierabend baue.',
    skipToContent: 'Zum Inhalt springen',
    aboutLink: 'Über mich',
    aboutText:
      'Neugierig, wer das alles baut? Mein Blog und alles über mich liegen woanders.',
    portraitAlt: 'Florian van der Galiën',
    language: 'Sprache',
    imprint: 'Impressum',
    privacy: 'Datenschutz',
    legalKicker: 'Rechtliches',
  },
} as const satisfies Localized<Record<string, string>>
