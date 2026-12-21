// @ts-check
import sitemap from '@astrojs/sitemap'
import { defineConfig, fontProviders } from 'astro/config'

const fontsource = fontProviders.fontsource()

// https://astro.build/config
export default defineConfig({
  site: 'https://flori.cloud',
  // The whole stylesheet is a few kB: inlining it saves the one request that
  // would otherwise block the first paint.
  build: { inlineStylesheets: 'always' },
  // Every URL ends in a slash, in links and in the built files alike.
  trailingSlash: 'always',
  // Imprint, privacy and the other language load on hover, before the click.
  prefetch: { prefetchAll: true },
  image: {
    // Responsive images: Astro crops to the requested shape and writes the
    // srcset itself. `responsiveStyles` adds its object-fit/-position rules.
    layout: 'constrained',
    responsiveStyles: true,
  },
  // Keep in sync with LOCALES in src/i18n/ui.ts.
  i18n: {
    locales: ['en', 'de'],
    defaultLocale: 'en',
  },
  integrations: [
    // Lists every page with its counterpart in the other language.
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', de: 'de' } },
      serialize(item) {
        const links = item.links ?? []
        const fallback = links.find(({ lang }) => lang === 'en')
        if (!fallback) return item
        return { ...item, links: [...links, { lang: 'x-default', url: fallback.url }] }
      },
    }),
  ],
  fonts: [
    {
      provider: fontsource,
      name: 'Space Grotesk',
      cssVariable: '--font-display',
      // 300 is the wordmark's "cloud"; everything else is bold.
      weights: [300, 700],
      fallbacks: ['system-ui', 'sans-serif'],
    },
    {
      provider: fontsource,
      name: 'Inter',
      cssVariable: '--font-body',
      weights: [400, 500, 600],
      fallbacks: ['system-ui', 'sans-serif'],
    },
  ],
})
