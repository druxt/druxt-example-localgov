import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { describe, expect, test } from '@jest/globals'

const require = createRequire(import.meta.url)
const { ICONS, civictheme, ownFonts, shapes } = require('../modules/civictheme.js')
const folder = new URL('../components/civictheme/', import.meta.url)

test("an icon is the shapes inside the kit's drawing", () => {
  expect(shapes('<svg width="24" viewBox="0 0 24 24">\n<path d="M1 2\n3"/>\n</svg>\n')).toBe(
    '<path d="M1 2 3"/>'
  )
})

test('the styles ask nobody else for a font', () => {
  const css =
    "@import url('https://fonts.googleapis.com/css2?family=Lexend:wght@400;500&display=swap');\n.a { color: red; }"
  expect(ownFonts(css)).toBe('.a { color: red; }')
})

test("the stylesheet is the kit's files, its variables and base first", () => {
  // A stand-in kit: the tests run without the site's own packages.
  const kit = mkdtempSync(join(tmpdir(), 'civictheme-'))
  try {
    mkdirSync(join(kit, 'assets/icons'), { recursive: true })
    for (const name of ICONS) {
      writeFileSync(join(kit, 'assets/icons', `${name}.svg`), `<svg><path d="${name}"/></svg>`)
    }
    const { css, icons } = civictheme(kit)
    expect(css.slice(0, 3)).toEqual([
      join(kit, 'dist/civictheme.variables.css'),
      join(kit, 'dist/civictheme.base.css'),
      join(kit, 'components/01-atoms/button/button.css'),
    ])
    expect(new Set(css).size).toBe(css.length)
    expect(icons.bars).toBe('<path d="bars"/>')
    expect(Object.keys(icons)).toEqual(ICONS)
  } finally {
    rmSync(kit, { recursive: true, force: true })
  }
})

describe('the components', () => {
  const sources = readdirSync(folder)
    .filter((file) => file.endsWith('.vue'))
    .map((file) => [file, readFileSync(new URL(file, folder), 'utf8')])

  test('come with their licence', () => {
    expect(existsSync(new URL('LICENSE', folder))).toBe(true)
  })

  // An icon the module does not read draws nothing, with no error.
  test.each(sources)('%s names only icons the module reads', (file, source) => {
    const named = [...source.matchAll(/(?<![:\w-])(?:symbol|icon)="([a-z][\w-]*)"/g)].map(
      ([, name]) => name
    )
    expect(named.filter((name) => !ICONS.includes(name))).toEqual([])
  })
})
