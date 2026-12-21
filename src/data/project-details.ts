import type { ImageMetadata } from 'astro'
import type { Localized } from '../i18n/ui'
import btvCurriculum from '../assets/projects/shots/beyond-the-vibe-curriculum.png'
import btvIntro from '../assets/projects/shots/beyond-the-vibe-intro.png'
import btvLessons from '../assets/projects/shots/beyond-the-vibe-lessons.png'
import kiboAdmin from '../assets/projects/shots/kibo-admin.webp'
import kiboBoard from '../assets/projects/shots/kibo-board.webp'
import kiboLanding from '../assets/projects/shots/kibo-landing.png'
import konturaChat from '../assets/projects/shots/kontura-chat.png'
import konturaLanding from '../assets/projects/shots/kontura-landing.png'
import konturaValidator from '../assets/projects/shots/kontura-validator.png'

export interface Shot {
  image: ImageMetadata
  /** Shown on the screenshot and used as its alternative text. */
  caption: Localized
}

export interface ProjectDetail {
  /** For search results: up to about 155 characters. */
  description: Localized
  /** Two or three sentences for the "What it is" tile. */
  intro: Localized<string[]>
  facts: { label: Localized; value: Localized }[]
  /** Product names are the same in every language; only the groups differ. */
  stack: { label: Localized; items: string[] }[]
  /** Short notes on how it is built. */
  notes: Localized<string[]>
  /** The first one is shown large. */
  shots: [Shot, Shot, Shot]
  /** Which of them link previews show, cropped to 1200×630 from the top. */
  shareShot: 0 | 1 | 2
  /** The public repository, where there is one. */
  repo?: string
}

const same = (value: string): Localized => ({ en: value, de: value })

const LABEL = {
  status: { en: 'Status', de: 'Status' },
  language: { en: 'Language', de: 'Sprache' },
  price: { en: 'Price', de: 'Preis' },
  source: { en: 'Source', de: 'Quellcode' },
  frontend: same('Frontend'),
  backend: same('Backend'),
  hosting: same('Hosting'),
  tooling: { en: 'Tooling and tests', de: 'Werkzeug und Tests' },
} satisfies Record<string, Localized>

/** Keyed by the project's `id` in `projects.ts`. */
export const DETAILS: Record<string, ProjectDetail> = {
  'beyond-the-vibe': {
    description: {
      en: 'A hands-on video course for founders building with AI: 24 lessons from an empty folder to a live app. With tech stack, facts and screenshots.',
      de: 'Ein Videokurs für alle, die mit KI gründen: in 24 Lektionen vom leeren Ordner zur fertigen App. Mit Tech-Stack, Fakten und Screenshots.',
    },
    shareShot: 0,
    intro: {
      en: [
        'A hands-on video course for founders building with AI. Across 24 lessons a travel log grows from an empty folder into a live app, and every step gets checked before it counts.',
        'The course platform is my own build too: sign-in, checkout and the video player.',
      ],
      de: [
        'Ein praxisnaher Videokurs für Gründerinnen und Gründer, die mit KI entwickeln. In 24 Lektionen wird aus einem leeren Ordner ein Reisetagebuch als fertige App, und jeder Schritt wird geprüft, bevor er zählt.',
        'Auch die Kursplattform habe ich selbst gebaut: Anmeldung, Kauf und Videoplayer.',
      ],
    },
    facts: [
      {
        label: LABEL.status,
        value: {
          en: 'Modules 1 and 2 are out',
          de: 'Modul 1 und 2 sind erschienen',
        },
      },
      {
        label: { en: 'Launch', de: 'Start' },
        value: { en: '25 November 2026', de: '25. November 2026' },
      },
      {
        label: { en: 'Lessons', de: 'Lektionen' },
        value: {
          en: '16 of 24 published',
          de: '16 von 24 veröffentlicht',
        },
      },
      { label: LABEL.language, value: { en: 'English', de: 'Englisch' } },
      {
        label: LABEL.price,
        value: { en: '€149 incl. VAT', de: '149 € inkl. MwSt.' },
      },
    ],
    stack: [
      { label: LABEL.frontend, items: ['Astro', 'Vue', 'Tailwind CSS', 'shadcn-vue'] },
      {
        label: LABEL.backend,
        items: ['Cloudflare Workers', 'D1', 'Drizzle ORM', 'Better Auth'],
      },
      {
        label: { en: 'Services', de: 'Dienste' },
        items: ['Bunny Stream', 'Video.js', 'Creem', 'Resend', 'Plausible'],
      },
      { label: LABEL.tooling, items: ['Bun', 'TypeScript', 'oxlint'] },
    ],
    notes: {
      en: [
        'Sign-in works without a password: a magic link plus a code by email.',
        'Agents that ask for Markdown get the landing page as Markdown, and there is an llms.txt.',
        'The on-screen graphics are HTML compositions rendered to video. The rough cut comes from VibeCutter, a macOS app I wrote for it.',
        'Analytics run on a self-hosted Plausible, without cookies.',
      ],
      de: [
        'Die Anmeldung kommt ohne Passwort aus: ein Magic Link und ein Code per E-Mail.',
        'Agenten, die Markdown anfragen, bekommen die Startseite als Markdown, dazu gibt es eine llms.txt.',
        'Die Einblendungen sind HTML-Kompositionen, die als Video gerendert werden. Den Rohschnitt macht VibeCutter, eine macOS-App, die ich dafür geschrieben habe.',
        'Die Statistik läuft über ein selbst gehostetes Plausible, ohne Cookies.',
      ],
    },
    shots: [
      {
        image: btvLessons,
        caption: { en: 'The lessons on the landing page', de: 'Die Lektionen auf der Startseite' },
      },
      {
        image: btvIntro,
        caption: { en: 'The intro video', de: 'Das Einführungsvideo' },
      },
      {
        image: btvCurriculum,
        caption: { en: 'The full curriculum', de: 'Der ganze Lehrplan' },
      },
    ],
  },

  kontura: {
    description: {
      en: 'kontura writes and validates German e-invoices as ZUGFeRD or XRechnung, with drafts prepared by AI assistants. With tech stack, facts and screenshots.',
      de: 'kontura schreibt und prüft E-Rechnungen als ZUGFeRD oder XRechnung, KI-Assistenten bereiten Entwürfe vor. Mit Tech-Stack, Fakten und Screenshots.',
    },
    shareShot: 0,
    intro: {
      en: [
        'kontura writes German e-invoices as ZUGFeRD or XRechnung and validates each one before it goes out. It is made for freelancers and small businesses with customers in Germany.',
        'An AI assistant can prepare the drafts over MCP. Issuing an invoice stays with a person in the web app.',
      ],
      de: [
        'kontura schreibt E-Rechnungen als ZUGFeRD oder XRechnung und prüft jede, bevor sie rausgeht. Gedacht ist es für Selbstständige und kleine Unternehmen mit Kunden in Deutschland.',
        'Ein KI-Assistent kann die Entwürfe über MCP vorbereiten. Ausgestellt wird eine Rechnung immer von einem Menschen in der Web-App.',
      ],
    },
    facts: [
      {
        label: LABEL.status,
        value: { en: 'Free public beta', de: 'Kostenlose offene Beta' },
      },
      {
        label: { en: 'Started', de: 'Begonnen' },
        value: { en: 'October 2026', de: 'Oktober 2026' },
      },
      {
        label: { en: 'Formats', de: 'Formate' },
        value: { en: 'ZUGFeRD and XRechnung', de: 'ZUGFeRD und XRechnung' },
      },
      { label: LABEL.language, value: { en: 'German', de: 'Deutsch' } },
      { label: LABEL.source, value: { en: 'Closed', de: 'Nicht öffentlich' } },
    ],
    stack: [
      {
        label: LABEL.frontend,
        items: ['Astro', 'Vue', 'Pinia', 'Tailwind CSS', 'shadcn-vue'],
      },
      {
        label: LABEL.backend,
        items: ['Bun', 'PostgreSQL', 'Drizzle ORM', 'Better Auth', 'MCP server'],
      },
      {
        label: { en: 'Validation', de: 'Prüfung' },
        items: ['libxml2-wasm', 'SaxonJS', 'KoSIT rules', 'veraPDF'],
      },
      {
        label: { en: 'Hosting and tests', de: 'Hosting und Tests' },
        items: ['Docker', 'Traefik', 'Playwright', 'GitHub Actions'],
      },
    ],
    notes: {
      en: [
        'The MCP server lets an assistant draft and look things up. Its “issue” tool only hands back a link for a person to approve.',
        'Every invoice is validated twice, before approval and again when it is issued: against the XML schema, the EN 16931 rules and the KoSIT rules for XRechnung.',
        'A custom invoice template has to get through a set of worst-case invoices before it can be used.',
        'Sign-in supports passkeys and two-factor codes, and the server runs in Germany.',
      ],
      de: [
        'Über den MCP-Server kann ein Assistent Entwürfe anlegen und nachschlagen. Das Tool „issue“ gibt nur einen Link zurück, über den ein Mensch freigibt.',
        'Jede Rechnung wird zweimal geprüft, vor der Freigabe und noch einmal beim Ausstellen: gegen das XML-Schema, die Regeln der EN 16931 und die KoSIT-Regeln für die XRechnung.',
        'Eine eigene Rechnungsvorlage muss eine Reihe von Härtefall-Rechnungen überstehen, bevor sie genutzt werden kann.',
        'Die Anmeldung unterstützt Passkeys und Zwei-Faktor-Codes, der Server steht in Deutschland.',
      ],
    },
    shots: [
      {
        image: konturaLanding,
        caption: { en: 'Review and approve a draft', de: 'Entwurf prüfen und freigeben' },
      },
      {
        image: konturaChat,
        caption: { en: 'An assistant prepares the invoice', de: 'Ein Assistent bereitet die Rechnung vor' },
      },
      {
        image: konturaValidator,
        caption: { en: 'The free e-invoice validator', de: 'Der kostenlose E-Rechnungs-Prüfer' },
      },
    ],
  },

  kibo: {
    description: {
      en: 'Kibo is an open-source pinboard for daycare centers: lost and found, offers and dates, no account for parents. With tech stack, facts and screenshots.',
      de: 'Kibo ist eine digitale Pinnwand für Kitas, Open Source und für Eltern ohne Konto: Fundsachen, Angebote, Termine. Mit Tech-Stack und Screenshots.',
    },
    shareShot: 1,
    intro: {
      en: [
        'Kibo is a digital pinboard for daycare centers. The management sets up boards and shares them by link or QR code, and parents pin their notes in the browser: lost and found, offers and requests, notices and dates.',
        'It is open source. A daycare can host it itself or use the hosted instance.',
      ],
      de: [
        'Kibo ist eine digitale Pinnwand für Kitas. Die Leitung legt Bretter an und teilt sie per Link oder QR-Code, die Eltern pinnen ihre Zettel im Browser an: Fundsachen, Angebote und Gesuche, Hinweise und Termine.',
        'Kibo ist Open Source. Eine Kita kann es selbst betreiben oder die gehostete Instanz nutzen.',
      ],
    },
    facts: [
      { label: LABEL.status, value: same('Live') },
      {
        label: { en: 'First release', de: 'Erste Version' },
        value: { en: 'September 2026', de: 'September 2026' },
      },
      { label: { en: 'License', de: 'Lizenz' }, value: same('AGPL-3.0') },
      { label: LABEL.language, value: { en: 'German', de: 'Deutsch' } },
      {
        label: { en: 'Hosted', de: 'Gehostet' },
        value: {
          en: '€79 a year, 30 days free',
          de: '79 € im Jahr, 30 Tage gratis',
        },
      },
    ],
    stack: [
      { label: LABEL.frontend, items: ['Astro', 'Vue', 'Tailwind CSS', 'shadcn-vue'] },
      {
        label: LABEL.backend,
        items: ['Node.js', 'PostgreSQL', 'Drizzle ORM', 'Better Auth', 'Nodemailer'],
      },
      { label: LABEL.hosting, items: ['Docker Compose', 'Traefik'] },
      { label: LABEL.tooling, items: ['Bun', 'k6', 'oxlint', 'GitHub Actions'] },
    ],
    notes: {
      en: [
        'Parents need no account. A note can be taken down again from the device that pinned it.',
        'Notes disappear on their own after 7, 14 or 30 days.',
        'Spam protection works without storing plain IP addresses: a honeypot field and counters that only keep keyed hashes.',
        'New notes can arrive as a push notification per board, without an app.',
      ],
      de: [
        'Eltern brauchen kein Konto. Ein Zettel lässt sich von dem Gerät wieder abnehmen, das ihn angepinnt hat.',
        'Zettel verschwinden nach 7, 14 oder 30 Tagen von selbst.',
        'Der Spamschutz kommt ohne gespeicherte IP-Adressen im Klartext aus: ein Honeypot-Feld und Zähler, die nur Hashes mit Schlüssel behalten.',
        'Neue Zettel können je Brett als Push-Nachricht ankommen, ohne App.',
      ],
    },
    shots: [
      {
        image: kiboBoard,
        caption: { en: 'A board as parents see it', de: 'Ein Brett, wie Eltern es sehen' },
      },
      {
        image: kiboLanding,
        caption: { en: 'The landing page', de: 'Die Startseite' },
      },
      {
        image: kiboAdmin,
        caption: { en: 'Sharing a board by link or QR code', de: 'Ein Brett per Link oder QR-Code teilen' },
      },
    ],
    repo: 'https://github.com/florivdg/kibo',
  },
}
