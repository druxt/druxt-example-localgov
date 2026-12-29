// CivicTheme's own styles and icons, from its published kit, `@civictheme/sdc`.
// The kit's components are Twig, so components/civictheme/ has them as Vue
// components, with the kit's markup and class names. Its scripts are left out:
// they rewrite the page's HTML, which Vue does not expect, so the components
// that open and close do it themselves.

const { readFileSync } = require('fs')
const { dirname, join } = require('path')

// The components this site has. Each one's stylesheet is a file of its own.
const STYLES = [
  '01-atoms/button',
  '01-atoms/chip',
  '01-atoms/heading',
  '01-atoms/iframe',
  '01-atoms/label',
  '01-atoms/link',
  '01-atoms/paragraph',
  '01-atoms/table',
  '01-atoms/tag',
  '01-atoms/textfield',
  '02-molecules/accordion',
  '02-molecules/attachment',
  '02-molecules/basic-content',
  '02-molecules/breadcrumb',
  '02-molecules/callout',
  '02-molecules/event-card',
  '02-molecules/fast-fact-card',
  '02-molecules/figure',
  '02-molecules/map',
  '02-molecules/navigation-card',
  '02-molecules/next-step',
  '02-molecules/promo-card',
  '02-molecules/service-card',
  '02-molecules/single-filter',
  '02-molecules/subject-card',
  '02-molecules/tabs',
  '02-molecules/video-player',
  '03-organisms/alert',
  '03-organisms/banner',
  '03-organisms/campaign',
  '03-organisms/footer',
  '03-organisms/header',
  '03-organisms/list',
  '03-organisms/message',
  '03-organisms/mobile-navigation',
  '03-organisms/navigation',
  '03-organisms/promo',
  '03-organisms/side-navigation',
  '03-organisms/skip-link',
  '04-templates/page',
]

// The icons they draw, by the name CivicTheme gives each.
const ICONS = [
  'approve',
  'bars',
  'calendar-2',
  'cancel',
  'close',
  'close-outline',
  'download',
  'download-file',
  'down-arrow-1',
  'exclamation-mark-1',
  'exclamation-mark-2',
  'image',
  'information-mark',
  'left-arrow',
  'magnifier',
  'megaphone',
  'right-arrow-1',
  'right-arrow-2',
  'upper-right-arrow',
]

/**
 * What is inside an icon's `<svg>`. CivicTheme's icons are all 24 by 24.
 *
 * @param {string} svg - The icon's file.
 * @returns {string} Its shapes.
 */
const shapes = (svg) =>
  svg
    .replace(/^[\s\S]*?<svg[^>]*>/, '')
    .replace(/<\/svg>\s*$/, '')
    .replace(/\s+/g, ' ')
    .trim()

/**
 * CivicTheme's base styles, with no request to Google Fonts: the site serves
 * the same font itself, and a reader's browser asks nobody else for it.
 *
 * @param {string} css - The kit's base styles.
 * @returns {string} The styles without the imports.
 */
const ownFonts = (css) =>
  css.replace(/@import url\((['"])https:\/\/fonts\.googleapis\.com.*?\1\);\n?/g, '')

/**
 * The files of CivicTheme's stylesheet, in order, and its icons.
 *
 * @param {string} [kit] - Where the kit is installed.
 * @returns {{ css: string[], icons: object }} The files' paths, and each icon's shapes by its name.
 */
const civictheme = (kit = dirname(require.resolve('@civictheme/sdc/package.json'))) => ({
  css: [
    join(kit, 'dist/civictheme.variables.css'),
    join(kit, 'dist/civictheme.base.css'),
    ...STYLES.map((path) => join(kit, 'components', path, `${path.split('/')[1]}.css`)),
  ],
  icons: Object.fromEntries(
    ICONS.map((name) => [
      name,
      shapes(readFileSync(join(kit, 'assets/icons', `${name}.svg`), 'utf8')),
    ])
  ),
})

module.exports = { ICONS, civictheme, ownFonts, shapes }
