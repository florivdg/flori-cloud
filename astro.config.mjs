// @ts-check
import { defineConfig, fontProviders } from 'astro/config'

const fontsource = fontProviders.fontsource()

// https://astro.build/config
export default defineConfig({
  site: 'https://flori.cloud',
  // Keep in sync with LOCALES in src/i18n/ui.ts.
  i18n: {
    locales: ['en', 'de'],
    defaultLocale: 'en',
  },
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
