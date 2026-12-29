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
 * The U.S. kit's styles for a site that is not the government's: with no flag,
 * no padlock and none of the other pictures of its banner. The site has its own
 * photo, and the kit's own Public Sans in place of Source Sans. The pictures
 * that are left, and the fonts in designs/uswds.css, are in a folder beside it.
 *
 * @param {string} css - The kit's styles.
 * @returns {string} The styles without them.
 */
const forAnyone = (css) =>
  css
    .replace(/@charset[^;]*;/, '')
    .replace(/@font-face\s*\{[^}]*\}/g, '')
    .replace(/Source Sans Pro Web/g, 'Public Sans Web')
    .replace(/url\([^)]*(?:flag|lock|https|dot-gov|hero)[^)]*\)/g, 'none')
    .replace(/url\(\.\.\//g, 'url(uswds/')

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
  govuk: {
    files: () => [file('govuk-frontend/dist/govuk/govuk-frontend.min.css')],
    change: withoutBrand,
  },
  uswds: {
    assets: join(dirname(file('@uswds/uswds/css/uswds.min.css')), '..'),
    files: () => [file('@uswds/uswds/css/uswds.min.css')],
    change: (css) => inLayer(forAnyone(css)),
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
    { assets, change = (css) => css, files, fonts: [font, ...weights] = [] },
  ] of Object.entries(SHEETS)) {
    const own = join(rootDir, 'designs', `${id}.css`)
    if (this.options.dev) this.options.watch.push(own)
    // A font's styles name its files beside them, so both go in one folder.
    // Its licence goes with them.
    if (font) {
      const from = dirname(file(`@fontsource/${font}/400.css`))
      cpSync(join(from, 'files'), join(out, 'files'), { recursive: true })
      cpSync(join(from, 'LICENSE'), join(out, 'files', `${font}-LICENSE.txt`))
    }
    const css = [
      ...weights.map((weight) => readFileSync(file(`@fontsource/${font}/${weight}.css`), 'utf8')),
      change(
        files()
          .map((path) => readFileSync(path, 'utf8'))
          .join('\n')
      ),
      readFileSync(own, 'utf8'),
    ].join('\n')
    // Of a kit's pictures and fonts, only those the styles name, and its licence.
    if (assets) {
      for (const [, path] of css.matchAll(new RegExp(`url\\(${id}/([^)]+)\\)`, 'g')))
        cpSync(join(assets, path), join(out, id, path))
      cpSync(join(assets, '../LICENSE.md'), join(out, id, 'LICENSE.txt'))
    }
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
Object.assign(module.exports, { forAnyone, withoutBrand })
