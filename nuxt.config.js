import { readFileSync } from 'fs'
import { resolve } from 'path'

// The Drupal the site reads. `npm run dev` sets DRUXT_BASE_URL to the mock it
// starts, or leaves the one it was given, which names a real Drupal. The
// browser asks this site's own origin, proxied below, for everything it reads
// from Drupal. The address itself is in the pages' HTML, in the canonical link
// among others, so do not name one that has to stay private.
const backend = (process.env.DRUXT_BASE_URL || 'http://127.0.0.1:3005').replace(/\/+$/, '')

// The Druxt logo, for the screen Nuxt shows while it builds.
const logo = readFileSync(resolve(__dirname, 'static/druxt.svg'))

// No pages/ directory: druxt-router's catch-all route renders every path. A
// path that Drupal resolves to content renders through the wrapper of its
// type in components/druxt/entity/node/.
export default {
  target: 'server',
  telemetry: false,
  head: {
    htmlAttrs: { lang: 'en' },
    title: 'LocalGov Drupal',
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    ],
  },
  // The site's own few rules. modules/designs.js serves each design's.
  css: ['~/assets/css/site.css'],
  // plugins/smooth.client.js moves from page to page in place of Nuxt's own way.
  features: { transitions: false },
  plugins: [
    '~/plugins/links.js',
    '~/plugins/smooth.client.js',
    '~/plugins/stale.client.js',
    '~/plugins/words.js',
  ],
  // `npm run dev` runs the code once, as a built site does. Nuxt's default there
  // is a fresh copy for each page, which fills the memory after a few hundred.
  render: { bundleRenderer: { runInNewContext: false } },

  build: {
    // Nuxt's loading screen, with the Druxt logo and its colours.
    loadingScreen: {
      image: `data:image/svg+xml;base64,${logo.toString('base64')}`,
      colors: { client: '#108775', modern: '#108775', server: '#3498DB' },
    },
  },
  // druxt-site brings Druxt's router, entities, menus, views and blocks.
  // modules/designs.js brings each design's styles and components.
  modules: ['druxt-site', '~/modules/designs', '@druxt/example-tools'],
  // What every Druxt example has around it: the bar, the notes, the
  // code of each part and "Try it". Set it to false for the site alone.
  // guide.json has the steps to try, and DEMO.md has the same ones.
  druxtExample: {
    name: 'LocalGov',
    source: 'https://github.com/druxt/druxt-example-localgov',
    branch: '1.0.x',
    stackblitz: 'https://stackblitz.com/github/druxt/druxt-example-localgov/tree/1.0.x',
    steps: '~/guide.json',
    // The bar's own control here: the choice of design.
    control: '~/designs/control.js',
  },
  druxt: {
    baseUrl: backend,
    // JSON:API and the Decoupled Router through this site's own origin, so the
    // same setup works in StackBlitz, where the preview can't reach another
    // port. Druxt Site proxies Drupal's files the same way.
    proxy: { api: true },
  },
}
