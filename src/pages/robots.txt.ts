import type { APIRoute } from 'astro'

/** Allows everything and points crawlers at the sitemap of this `site`. */
export const GET: APIRoute = ({ site }) =>
  new Response(
    `User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap-index.xml', site).href}\n`,
  )
