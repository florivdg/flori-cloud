/** The Anbieterkennzeichnung, in one place: the imprint, the privacy policy
 * and the footer all read it. */
export const PROVIDER = {
  name: 'Florian van der Galiën',
  street: 'Rupprechtstr. 19',
  postalCode: '95444',
  city: 'Bayreuth',
  country: { en: 'Germany', de: 'Deutschland' },
  email: 'flori@beyondthevibe.dev',
  /** The personal site with the blog. */
  url: 'https://flori.dev',
} as const

/** The hosting provider's principal office, as listed in Cloudflare's terms. */
export const HOSTING = {
  name: 'Cloudflare, Inc.',
  location: {
    en: '101 Townsend Street, San Francisco, CA 94107, United States',
    de: '101 Townsend Street, San Francisco, CA 94107, USA',
  },
} as const
