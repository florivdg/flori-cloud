import type { ImageMetadata } from 'astro'
import type { SvgComponent } from 'astro/types'
import type { Localized } from '../i18n/ui'
import beyondTheVibe from '../assets/projects/beyond-the-vibe-v3.jpg'
import beyondTheVibeLogo from '../assets/projects/beyond-the-vibe-logo.svg'
import konturaLogo from '../assets/projects/kontura-logo.png'
import kiboLogo from '../assets/projects/kibo-logo.svg'

/** The tile colours of the palette; `Tile.astro` holds their values. */
export type Tone = 'lavender' | 'slate' | 'taupe' | 'peach'

interface ProjectInfo {
  id: string
  schemaType: 'Course' | 'SoftwareApplication'
  name: string
  url: string
  tone: Tone
  /** An SVG is drawn inline, anything else as an optimized image. */
  logo: ImageMetadata | SvgComponent
  kind: Localized
  description: Localized
}

export type StickerPoster = {
  design: 'kontura' | 'kibo'
  lines: Localized<[string, string]>
}

export type Project = ProjectInfo & (
  | { poster: StickerPoster }
  | { image: ImageMetadata; imageAlt: Localized; focus?: string; video?: string }
)

/** In page order. The first project gets the tall tile next to the headline. */
export const PROJECTS: Project[] = [
  {
    id: 'beyond-the-vibe',
    schemaType: 'Course',
    name: 'Beyond The Vibe',
    url: 'https://beyondthevibe.dev',
    tone: 'lavender',
    image: beyondTheVibe,
    logo: beyondTheVibeLogo,
    kind: { en: 'Video course', de: 'Videokurs' },
    description: {
      en: 'A hands-on video course about building reliable AI-agent workflows.',
      de: 'Ein praxisnaher Videokurs über verlässliche Workflows mit KI-Agenten.',
    },
    imageAlt: {
      en: 'Florian at his desk during a lesson of Beyond The Vibe',
      de: 'Florian an seinem Schreibtisch in einer Lektion von Beyond The Vibe',
    },
  },
  {
    id: 'kontura',
    schemaType: 'SoftwareApplication',
    name: 'kontura',
    url: 'https://getkontura.app',
    tone: 'slate',
    poster: {
      design: 'kontura',
      lines: { en: ['Invoice', 'sent.'], de: ['Rechnung', 'verschickt.'] },
    },
    logo: konturaLogo,
    kind: { en: 'Invoicing app', de: 'Rechnungs-App' },
    description: {
      en: 'German e-invoices as ZUGFeRD or XRechnung. AI assistants prepare the drafts, a person approves and issues them.',
      de: 'E-Rechnungen als ZUGFeRD oder XRechnung. KI-Assistenten bereiten Entwürfe vor, ein Mensch gibt sie frei und stellt sie aus.',
    },
  },
  {
    id: 'kibo',
    schemaType: 'SoftwareApplication',
    name: 'Kibo',
    url: 'https://www.mein-kibo.de',
    tone: 'taupe',
    poster: {
      design: 'kibo',
      lines: { en: ['Mitten', 'found.'], de: ['Handschuh', 'gefunden.'] },
    },
    logo: kiboLogo,
    kind: {
      en: 'Board for daycare centers · open source',
      de: 'Pinnwand für Kitas · Open Source',
    },
    description: {
      en: 'A digital pinboard where daycare parents post what is lost, found or up for grabs. No account, no messenger group.',
      de: 'Eine digitale Pinnwand, auf der Kita-Eltern anpinnen, was gesucht, gefunden oder zu verschenken ist. Ohne Konto, ohne Messenger-Gruppe.',
    },
  },
]

/** `beyondthevibe.dev` from `https://beyondthevibe.dev`, for link labels. */
export const domainOf = (url: string): string =>
  new URL(url).hostname.replace(/^www\./, '')
