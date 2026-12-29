import { readdirSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { describe, expect, test } from '@jest/globals'
import { load } from './fixtures/source.mjs'

const require = createRequire(import.meta.url)
const { DESIGNS, cookieOf, designOf } = await load('designs/index.js')
const { forAnyone, withoutBrand } = require('../modules/designs.js')
const root = new URL('../', import.meta.url)
const filesOf = (folder) =>
  readdirSync(new URL(folder, root), { recursive: true }).filter((file) => file.endsWith('.vue'))
const read = (file) => readFileSync(new URL(file, root), 'utf8')

describe('the design', () => {
  test('comes in the order of the countries', () => {
    const countries = DESIGNS.map(({ country }) => country)
    expect(countries).toEqual([...countries].sort())
  })

  test('is the one asked for', () => {
    expect(designOf('civictheme').name).toBe('CivicTheme')
  })

  test.each([undefined, '', 'atlantis'])('is the United Kingdom for %p', (id) => {
    expect(designOf(id).id).toBe('govuk')
  })

  test('is read from a cookie among others', () => {
    const cookies = 'a=1; localgov-design=sgds; b=2'
    expect(cookieOf(cookies, 'localgov-design')).toBe('sgds')
    expect(cookieOf('not-localgov-design=govuk', 'localgov-design')).toBe('')
    expect(cookieOf(undefined, 'localgov-design')).toBe('')
  })
})

test("GOV.UK's own font and crest are left out", () => {
  const css = withoutBrand(
    '@font-face{font-family:"GDS Transport";src:url(/assets/fonts/bold.woff2)}' +
      '.a{font-family:"GDS Transport",arial}.b{background:url(/assets/images/govuk-crest.svg)}'
  )
  expect(css).toBe('.a{font-family:Helvetica Neue,arial}.b{background:none}')
})

test("the U.S. government's own pictures are left out", () => {
  const css = forAnyone(
    '@charset "UTF-8";@font-face{font-family:Source Sans Pro Web;src:url(../fonts/a.woff2)}' +
      '.a{font-family:Source Sans Pro Web,arial}.b{background:url(../img/us_flag_small.png)}' +
      '.c{background:url(../img/icon-dot-gov.svg)}.d{mask:url(../img/usa-icons/lock.svg)}' +
      '.e{background:url(../img/icon-https.svg)}.f{mask:url(../img/usa-icons/add.svg)}'
  )
  expect(css).toBe(
    '.a{font-family:Public Sans Web,arial}.b{background:none}.c{background:none}.d{mask:none}' +
      '.e{background:none}.f{mask:url(uswds/img/usa-icons/add.svg)}'
  )
})

// A component a design does not have draws nothing, with no error.
describe('the components', () => {
  const used = new Set(
    ['components/druxt/', 'components/localgov/', 'layouts/']
      .flatMap((folder) => filesOf(folder).map((file) => read(folder + file)))
      .flatMap((source) => [...source.matchAll(/<Ui([A-Z]\w+)/g)].map(([, name]) => name))
  )

  test('are used by name', () => {
    expect([...used]).toContain('NavigationCard')
  })

  test.each(DESIGNS.map(({ id }) => id))('%s has every one a page uses', (id) => {
    const own = filesOf(`components/${id}/`).map((file) => file.slice(0, -4))
    expect([...used].filter((name) => !own.includes(name))).toEqual([])
  })

  // `linkOf` takes "(opens new tab)" out of an editor's words, so a design has to say it.
  test.each(DESIGNS.map(({ id }) => id))('%s says that a link opens a new tab', (id) => {
    const silent = filesOf(`components/${id}/`).filter((file) => {
      const source = read(`components/${id}/${file}`)
      const opens = /<LocalgovAnchor[^>]*:new-window/.test(source)
      return opens && !/ in (a )?new tab|TextIcon/.test(source)
    })
    expect(silent).toEqual([])
  })

  test.each(['sgds', 'uswds'])('%s has a component for each of the others', (id) => {
    expect(filesOf(`components/${id}/`).sort()).toEqual(filesOf('components/govuk/').sort())
  })

  // It is for real government sites alone.
  test("do not have SGDS's own masthead", () => {
    const sources = filesOf('components/sgds/').map((file) => read(`components/sgds/${file}`))
    expect(sources.length).toBeGreaterThan(0)
    expect(sources.filter((source) => /masthead/i.test(source))).toEqual([])
  })

  // They are for U.S. government sites alone.
  test("do not have the U.S. government's banner, identifier or marks", () => {
    const sources = filesOf('components/uswds/').map((file) => read(`components/uswds/${file}`))
    expect(sources.length).toBeGreaterThan(0)
    const marks = /usa-(banner|identifier)|\b(flag|seal|padlock)\b|official website|\.gov\b/i
    const drawn = sources.map((source) => source.replace(/<!--.*?-->/gs, ''))
    expect(drawn.filter((source) => marks.test(source))).toEqual([])
    expect(sources.some((source) => source.includes('It is not a government website.'))).toBe(true)
  })
})
