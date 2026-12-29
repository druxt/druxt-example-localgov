// Each design's stylesheet, made from its government's own published kit, and
// served by itself: a page loads the one its visitor chose and no other.

const { createHash } = require('crypto')
const { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } = require('fs')
const { dirname, join, resolve } = require('path')
const { civictheme, ownFonts } = require('./civictheme')

const file = (name) => require.resolve(name)

/**
 * GOV.UK's styles with a font any site may use. Its own font and its crown are
 * for GOV.UK alone, so neither is in the file.
 *
 * @param {string} css - The kit's styles.
 * @returns {string} The styles without them.
 */
const withoutBrand = (css) =>
  css
    .replace(/@font-face\s*\{[^}]*\}/g, '')
    .replace(/["']?GDS Transport["']?/g, 'Helvetica Neue')
    .replace(/url\([^)]*govuk-crest[^)]*\)/g, 'none')

/**
 * A kit's styles in a layer of their own, unchanged. A layer gives way to all
 * the CSS outside it, so the site's own rules and the example's bar win over the
 * kit's rules for plain tags.
 *
 * @param {string} css - The kit's styles.
 * @returns {string} The styles, in a layer.
 */
const inLayer = (css) => `@layer kit {\n${css}\n}`

/** What each design's stylesheet is made of, in order. */
const SHEETS = {
  govuk: {
    files: () => [file('govuk-frontend/dist/govuk/govuk-frontend.min.css')],
    change: withoutBrand,
  },
  nldesign: {
    fonts: ['noto-sans', 400, 600, 700],
    files: () => [
      file('@utrecht/component-library-css/dist/index.css'),
      file('@utrecht/component-library-css/dist/html.css'),
      file('@nl-design-system-unstable/voorbeeld-design-tokens/dist/theme.css'),
    ],
  },
  civictheme: {
    fonts: ['lexend', 400, 500, 600, 700],
    files: () => civictheme().css,
    change: ownFonts,
  },
  // The colours, the sizes and the styles of plain tags. SGDS keeps the rest of
  // its styles inside its web components, which a server can't draw in Vue 2.
  sgds: {
    fonts: ['inter', 400, 600, 700],
    files: () =>
      ['themes/root', 'themes/responsive', 'themes/day', 'themes/red', 'css/reboot'].map((name) =>
        file(`@govtechsg/sgds-web-component/${name}.css`)
      ),
    change: inLayer,
  },
}

module.exports = function DesignsModule() {
  const serveStatic = require('serve-static')
  const { rootDir } = this.options
  const out = resolve(rootDir, 'node_modules/.cache/designs')
  rmSync(out, { force: true, recursive: true })
  mkdirSync(out, { recursive: true })
  const version = createHash('sha256')

  for (const [
    id,
    { change = (css) => css, files, fonts: [font, ...weights] = [] },
  ] of Object.entries(SHEETS)) {
    const own = join(rootDir, 'designs', `${id}.css`)
    if (this.options.dev) this.options.watch.push(own)
    // A font's styles name its files beside them, so both go in one folder.
    if (font)
      cpSync(join(dirname(file(`@fontsource/${font}/400.css`)), 'files'), join(out, 'files'), {
        recursive: true,
      })
    const css = [
      ...weights.map((weight) => readFileSync(file(`@fontsource/${font}/${weight}.css`), 'utf8')),
      change(
        files()
          .map((path) => readFileSync(path, 'utf8'))
          .join('\n')
      ),
      readFileSync(own, 'utf8'),
    ].join('\n')
    version.update(css)
    writeFileSync(join(out, `${id}.css`), css)
  }

  this.addServerMiddleware({ path: '/_designs', handler: serveStatic(out, { maxAge: '1h' }) })
  this.addPlugin({
    src: resolve(__dirname, 'civictheme.plugin.js'),
    fileName: 'civictheme-icons.js',
    options: { icons: civictheme().icons },
  })
  this.addPlugin({
    src: resolve(__dirname, 'designs.plugin.js'),
    fileName: 'designs.js',
    options: { version: version.digest('hex').slice(0, 8) },
  })
}
module.exports.withoutBrand = withoutBrand
