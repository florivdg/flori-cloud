/** The Anbieterkennzeichnung, in one place: the imprint, the privacy policy
 * and the footer all read it. */
export const PROVIDER = {
  name: 'Florian van der Galiën',
  street: 'Rupprechtstr. 19',
  postalCode: '95444',
  city: 'Bayreuth',
  country: { en: 'Germany', de: 'Deutschland' },
  email: 'flori@beyondthevibe.dev',
  /** The personal site with the blog; the header and footer link it. */
  url: 'https://flori.dev',
} as const

/** Who serves this site. The privacy policy names it as the processor of the
 * server logs, so fill this in before going live. */
export const HOSTING = {
  name: '[HOSTING PROVIDER]',
  location: { en: '[COUNTRY]', de: '[LAND]' },
} as const
