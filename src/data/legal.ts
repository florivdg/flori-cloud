import type { Localized } from '../i18n/ui'
import { HOSTING, PROVIDER } from './provider'

/** A legal page: sections of paragraphs, each paragraph a list of lines. */
export interface LegalPage {
  title: string
  description: string
  intro?: string
  sections: { heading: string; paragraphs: string[][] }[]
}

const cityLine = `${PROVIDER.postalCode} ${PROVIDER.city}`
const address = (country: string) => [
  PROVIDER.name,
  PROVIDER.street,
  cityLine,
  country,
]

export const IMPRINT: Localized<LegalPage> = {
  en: {
    title: 'Imprint',
    description: 'Provider identification per § 5 DDG for flori.cloud.',
    intro: 'Information per § 5 DDG (Digitale-Dienste-Gesetz).',
    sections: [
      { heading: 'Provider', paragraphs: [address(PROVIDER.country.en)] },
      { heading: 'Contact', paragraphs: [[`Email: ${PROVIDER.email}`]] },
      {
        heading: 'Responsible for content per § 18 Abs. 2 MStV',
        paragraphs: [[PROVIDER.name, `${PROVIDER.street}, ${cityLine}`]],
      },
      {
        heading: 'Liability',
        paragraphs: [
          [
            'The content on this site is prepared with care, but I cannot guarantee its accuracy or completeness. Where this site links to external pages, the operators of those pages are solely responsible for their content; I have no influence over it and adopt none of it as my own.',
          ],
        ],
      },
    ],
  },
  de: {
    title: 'Impressum',
    description: 'Anbieterkennzeichnung nach § 5 DDG für flori.cloud.',
    intro: 'Angaben gemäß § 5 DDG (Digitale-Dienste-Gesetz).',
    sections: [
      { heading: 'Anbieter', paragraphs: [address(PROVIDER.country.de)] },
      { heading: 'Kontakt', paragraphs: [[`E-Mail: ${PROVIDER.email}`]] },
      {
        heading: 'Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV',
        paragraphs: [[PROVIDER.name, `${PROVIDER.street}, ${cityLine}`]],
      },
      {
        heading: 'Haftung',
        paragraphs: [
          [
            'Die Inhalte dieser Seite werden mit Sorgfalt erstellt; für ihre Richtigkeit und Vollständigkeit kann ich jedoch keine Gewähr übernehmen. Für die Inhalte verlinkter externer Seiten sind ausschließlich deren Betreiber verantwortlich; ich habe darauf keinen Einfluss und mache sie mir nicht zu eigen.',
          ],
        ],
      },
    ],
  },
}

export const PRIVACY: Localized<LegalPage> = {
  en: {
    title: 'Privacy policy',
    description: 'What flori.cloud processes when you visit, and why.',
    sections: [
      {
        heading: 'Who is responsible',
        paragraphs: [
          [...address(PROVIDER.country.en), `Email: ${PROVIDER.email}`],
        ],
      },
      {
        heading: 'What is processed, and why',
        paragraphs: [
          [
            `Server logs. When you visit, the host of this site (${HOSTING.name}, ${HOSTING.location.en}) processes your IP address, the time of the request, the page requested and the browser identification your device sends. This is needed to deliver the site and to keep it secure. The legal basis is Art. 6(1)(f) GDPR: my legitimate interest in running a stable and secure website.`,
          ],
          [
            'Nothing else. This site sets no cookies, runs no analytics or tracking, has no forms and no accounts. Fonts and images are served from this site itself, so your browser contacts no third party to display it.',
          ],
        ],
      },
      {
        heading: 'Links to other sites',
        paragraphs: [
          [
            'The projects shown here live on their own websites. Once you follow a link, the privacy policy of that site applies.',
          ],
        ],
      },
      {
        heading: 'Your rights',
        paragraphs: [
          [
            `Under the GDPR you have the right to access, rectification, erasure, restriction of processing and data portability, and the right to object to processing based on legitimate interests. To use any of them, write to ${PROVIDER.email}.`,
          ],
          [
            'You may also lodge a complaint with a data protection authority. The one responsible for me is the Bayerisches Landesamt für Datenschutzaufsicht (BayLDA), Ansbach.',
          ],
        ],
      },
    ],
  },
  de: {
    title: 'Datenschutzerklärung',
    description:
      'Was flori.cloud bei einem Besuch verarbeitet, und zu welchem Zweck.',
    sections: [
      {
        heading: 'Verantwortlicher',
        paragraphs: [
          [...address(PROVIDER.country.de), `E-Mail: ${PROVIDER.email}`],
        ],
      },
      {
        heading: 'Was verarbeitet wird, und wozu',
        paragraphs: [
          [
            `Server-Logs. Beim Aufruf dieser Seite verarbeitet der Hoster (${HOSTING.name}, ${HOSTING.location.de}) Ihre IP-Adresse, den Zeitpunkt der Anfrage, die aufgerufene Seite und die Browserkennung, die Ihr Gerät sendet. Das ist nötig, um die Seite auszuliefern und sicher zu betreiben. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO: mein berechtigtes Interesse an einem stabilen und sicheren Betrieb der Website.`,
          ],
          [
            'Sonst nichts. Diese Seite setzt keine Cookies, nutzt weder Analyse noch Tracking und hat keine Formulare und keine Konten. Schriften und Bilder liefert die Seite selbst aus; Ihr Browser nimmt für die Darstellung keinen Kontakt zu Dritten auf.',
          ],
        ],
      },
      {
        heading: 'Links zu anderen Seiten',
        paragraphs: [
          [
            'Die hier gezeigten Projekte liegen auf eigenen Websites. Sobald Sie einem Link folgen, gilt die Datenschutzerklärung der jeweiligen Seite.',
          ],
        ],
      },
      {
        heading: 'Ihre Rechte',
        paragraphs: [
          [
            `Nach der DSGVO haben Sie das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und Datenübertragbarkeit sowie das Recht, einer Verarbeitung auf Grundlage berechtigter Interessen zu widersprechen. Schreiben Sie dazu an ${PROVIDER.email}.`,
          ],
          [
            'Außerdem können Sie sich bei einer Datenschutzaufsichtsbehörde beschweren. Für mich zuständig ist das Bayerische Landesamt für Datenschutzaufsicht (BayLDA), Ansbach.',
          ],
        ],
      },
    ],
  },
}
