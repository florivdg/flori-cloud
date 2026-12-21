import type { ImageMetadata } from 'astro'
import type { SvgComponent } from 'astro/types'
import type { Localized } from '../i18n/ui'
import beyondTheVibe from '../assets/projects/beyond-the-vibe.jpg'
import beyondTheVibeLogo from '../assets/projects/beyond-the-vibe-logo.png'
import kontura from '../assets/projects/kontura.png'
import konturaLogo from '../assets/projects/kontura-logo.png'
import kibo from '../assets/projects/kibo.webp'
import kiboLogo from '../assets/projects/kibo-logo.svg'

/** The tile colours of the palette; `Tile.astro` holds their values. */
export type Tone = 'lavender' | 'slate' | 'taupe' | 'peach'

export interface Project {
  id: string
  name: string
  url: string
  tone: Tone
  image: ImageMetadata
  /** Which part of the image the crop keeps: `left top`, `right`, …;
   * the centre if unset. */
  focus?: string
  /** An SVG is drawn inline, anything else as an optimized image. */
  logo: ImageMetadata | SvgComponent
  /** A muted, looping mood clip under `public/`; the image is its poster. */
  video?: string
  kind: Localized
  description: Localized
  imageAlt: Localized
}

/** In page order. The first project gets the tall tile next to the headline. */
export const PROJECTS: Project[] = [
  {
    id: 'beyond-the-vibe',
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
    name: 'kontura',
    url: 'https://getkontura.app',
    tone: 'slate',
    image: kontura,
    focus: 'right',
    logo: konturaLogo,
    kind: { en: 'Invoicing app', de: 'Rechnungs-App' },
    description: {
      en: 'German e-invoices as ZUGFeRD or XRechnung. AI assistants prepare the drafts, a person approves and issues them.',
      de: 'E-Rechnungen als ZUGFeRD oder XRechnung. KI-Assistenten bereiten Entwürfe vor, ein Mensch gibt sie frei und stellt sie aus.',
    },
    imageAlt: {
      en: 'kontura: write, check and send e-invoices',
      de: 'kontura: E-Rechnungen schreiben, prüfen, versenden',
    },
  },
  {
    id: 'kibo',
    name: 'Kibo',
    url: 'https://www.mein-kibo.de',
    tone: 'taupe',
    image: kibo,
    focus: 'left top',
    logo: kiboLogo,
    kind: {
      en: 'Board for daycare centers · open source',
      de: 'Pinnwand für Kitas · Open Source',
    },
    description: {
      en: 'A digital pinboard where daycare parents post what is lost, found or up for grabs. No account, no messenger group.',
      de: 'Eine digitale Pinnwand, auf der Kita-Eltern anpinnen, was gesucht, gefunden oder zu verschenken ist. Ohne Konto, ohne Messenger-Gruppe.',
    },
    imageAlt: {
      en: 'A Kibo pinboard with coloured notes',
      de: 'Eine Kibo-Pinnwand mit farbigen Zetteln',
    },
  },
]

/** `beyondthevibe.dev` from `https://beyondthevibe.dev`, for link labels. */
export const domainOf = (url: string): string =>
  new URL(url).hostname.replace(/^www\./, '')
