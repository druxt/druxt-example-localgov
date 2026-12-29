import { describe, expect, test } from '@jest/globals'
import { load } from './fixtures/source.mjs'

const lg = await load('utils/localgov.js')

describe('a link field', () => {
  test('gives its words and its address', () => {
    expect(
      lg.linkOf({ uri: 'entity:node/1', resolvable_uri: '/news', title: 'News' }, true)
    ).toEqual({
      to: '/news',
      text: 'News',
      newWindow: true,
    })
  })

  test('from a Drupal that sends no resolvable address still goes there', () => {
    expect(lg.linkOf({ uri: 'entity:node/1', title: 'News' }).to).toBe('/node/1')
    expect(lg.linkOf({ uri: 'internal:/news', title: 'News' }).to).toBe('/news')
  })

  test('with no words shows its address', () => {
    expect(lg.linkOf({ resolvable_uri: 'https://example.com/', title: '' }).text).toBe(
      'https://example.com/'
    )
  })

  test('leaves the words about a new tab to the design', () => {
    const title = 'Go to Github (opens new tab)'
    expect(lg.linkOf({ resolvable_uri: 'https://github.com/', title })).toEqual({
      to: 'https://github.com/',
      text: 'Go to Github',
      newWindow: true,
    })
  })

  test('with nothing in it is no link', () => {
    expect(lg.linkOf()).toBeNull()
    expect(lg.linkOf({ title: 'News' })).toBeNull()
  })
})

describe("a page's head", () => {
  const meta = (attributes) => ({ tag: 'meta', attributes })

  test("has Drupal's title and its meta tags", () => {
    const tags = [
      meta({ name: 'title', content: 'News | The council' }),
      meta({ name: 'description', content: 'What is new' }),
      meta({ property: 'og:title', content: 'News' }),
      { tag: 'link', attributes: { rel: 'canonical', href: '/news' } },
    ]
    expect(lg.headOf(tags, 'News')).toEqual({
      title: 'News | The council',
      meta: [
        { hid: 'description', name: 'description', content: 'What is new' },
        { hid: 'og:title', property: 'og:title', content: 'News' },
      ],
    })
  })

  test("leaves out Drupal's schema.org data, which is no meta tag", () => {
    const image = { '@type': 'ImageObject', url: '/a.jpg' }
    const tags = [meta({ name: 'image', content: image, schema_metatag: true })]
    expect(lg.headOf(tags, 'News').meta).toEqual([])
  })

  test.each([[undefined], [null], [[null, meta()]]])('has the title of the node, with %j', (tags) =>
    expect(lg.headOf(tags, 'News')).toEqual({ title: 'News', meta: [] })
  )
})

describe('a node', () => {
  test('lives at its alias, or at its number', () => {
    expect(lg.pathOf({ attributes: { path: { alias: '/news' }, drupal_internal__nid: 4 } })).toBe(
      '/news'
    )
    expect(lg.pathOf({ attributes: { path: { alias: null }, drupal_internal__nid: 4 } })).toBe(
      '/node/4'
    )
    expect(lg.pathOf()).toBe('')
  })

  test('is a link by its title', () => {
    expect(lg.nodeLink({ attributes: { title: 'News', path: { alias: '/news' } } })).toEqual({
      to: '/news',
      text: 'News',
    })
  })

  test("has an editor's summary, or the start of its body", () => {
    expect(
      lg.summaryOf({ attributes: { body: { summary: 'Short', processed: '<p>Long</p>' } } })
    ).toBe('Short')
    expect(lg.summaryOf({ attributes: { body: { summary: '', processed: '<p>Long</p>' } } })).toBe(
      'Long'
    )
    expect(lg.summaryOf({ attributes: {} })).toBe('')
  })
})

describe('the words of some HTML', () => {
  test('have no tags and no entities', () => {
    expect(
      lg.plain('<p>Fish&nbsp;&amp; chips</p>\n<p>it&#39;s &quot;1 &lt; 2&quot; &gt;</p>')
    ).toBe('Fish & chips it’s "1 < 2" >')
  })

  test('decode once, so written-out markup stays as words', () => {
    expect(lg.plain('&amp;lt;b&amp;gt;')).toBe('&lt;b&gt;')
  })

  test('are cut after a whole word', () => {
    expect(lg.plain('one two three', 9)).toBe('one two…')
    expect(lg.plain('one two', 7)).toBe('one two')
  })
})

describe('dates', () => {
  test('a day is the same wherever it is read', () => {
    expect(lg.dateOf('2021-09-10')).toEqual({ iso: '2021-09-10', text: '10 September 2021' })
    expect(lg.dateOf()).toBeNull()
    expect(lg.dateOf('soon')).toBeNull()
  })

  test("an event is in its own time zone, not the server's", () => {
    expect(
      lg.eventDate({
        value: '2022-07-22T23:30:00+01:00',
        end_value: '2022-07-22T23:45:00+01:00',
        timezone: 'Europe/London',
      })
    ).toEqual({
      iso: '2022-07-22T23:30:00+01:00',
      text: '22 July 2022',
      hours: '23:30 to 23:45',
      year: '2022',
    })
  })

  test('an event can go on past its day', () => {
    const { text } = lg.eventDate({
      value: '2021-12-31T10:00:00Z',
      end_value: '2022-01-01T11:00:00Z',
    })
    expect(text).toBe('31 December 2021 to 1 January 2022')
  })

  test('an event can have no end, or no date', () => {
    expect(lg.eventDate({ value: '2021-12-31T10:00:00Z' }).hours).toBe('10:00')
    expect(lg.eventDate()).toBeNull()
  })

  test('is in the year of its own time zone', () => {
    const value = '2025-12-31T23:30:00+00:00'
    expect(lg.eventDate({ value, timezone: 'Europe/Paris' }).year).toBe('2026')
    expect(lg.eventDate({ value }).year).toBe('2025')
  })
})

test('an address leaves out its empty lines', () => {
  expect(
    lg.addressLines({
      address_line1: '1 High Street',
      address_line2: '',
      locality: 'Oxford',
      postal_code: 'OX1 1AA',
    })
  ).toEqual(['1 High Street', 'Oxford', 'OX1 1AA'])
  expect(lg.addressLines()).toEqual([])
})

test('a file says its size', () => {
  expect([undefined, 10, 13264, 3500000].map(lg.fileSize)).toEqual(['', '1 KB', '13 KB', '3.3 MB'])
})

describe('a video', () => {
  test.each([
    [
      'https://www.youtube.com/watch?v=E_0_YojAiGs&list=PL1',
      'https://www.youtube-nocookie.com/embed/E_0_YojAiGs',
    ],
    [
      'https://www.youtube.com/watch?list=PL1&v=E_0_YojAiGs',
      'https://www.youtube-nocookie.com/embed/E_0_YojAiGs',
    ],
    ['https://youtu.be/E_0_YojAiGs', 'https://www.youtube-nocookie.com/embed/E_0_YojAiGs'],
    ['https://vimeo.com/12345', 'https://player.vimeo.com/video/12345'],
    ['https://example.com/a.mp4', ''],
    [undefined, ''],
  ])('%s plays at %s', (url, player) => {
    expect(lg.videoPlayer(url)).toBe(player)
  })
})

test('a place has a map, and nowhere has none', () => {
  const map = lg.mapOf({ lat: 51.5, lon: -0.1 })
  expect(map.src).toContain('marker=51.5%2C-0.1')
  expect(map.to).toContain('#map=14/51.5/-0.1')
  expect(lg.mapOf()).toBeNull()
  expect(lg.mapOf({ lat: 51.5 })).toBeNull()
})

describe('an alert banner', () => {
  const on = (pages, negate = '0') => ({ request_path: { pages, negate } })

  test('is one of the kinds CivicTheme draws', () => {
    expect(['20--minor', '50--major', '00--announcement', undefined].map(lg.alertType)).toEqual([
      'warning',
      'error',
      'information',
      'information',
    ])
  })

  test.each([
    ['no paths at all', undefined, '/news', true],
    ['the path itself', on('/events\r\n/news'), '/news', true],
    ['another path', on('/events'), '/news', false],
    ['anything below a path', on('/news/*'), '/news/2021/a', true],
    ['a path that only starts the same', on('/news'), '/newsroom', false],
    ['a dot, which is a dot', on('/a.b'), '/aXb', false],
    ['all but the paths', on('/news', '1'), '/news', false],
    ['all but the paths, elsewhere', on('/news', '1'), '/events', true],
  ])('for %s', (name, visibility, path, shows) => {
    expect(lg.alertShows(visibility, path)).toBe(shows)
  })

  test('can be for the front page', () => {
    expect(lg.alertShows(on('<front>'), '/', true)).toBe(true)
    expect(lg.alertShows(on('<front>'), '/news')).toBe(false)
  })

  test('is for a page by any of its paths, and hidden from it by any', () => {
    expect(lg.alertShows(on('/home'), ['/', '/home'], true)).toBe(true)
    expect(lg.alertShows(on('/home', '1'), ['/', '/home'], true)).toBe(false)
    expect(lg.alertShows(on('/news', '1'), ['/', '/home'], true)).toBe(true)
  })
})

describe('an editor’s sections', () => {
  const paragraph = (id, layout) => ({
    id,
    attributes: { behavior_settings: { layout_paragraphs: layout } },
  })

  test('are a tree, each paragraph in its column and in order', () => {
    const tree = lg.sections([
      paragraph('text', { parent_uuid: null, region: null }),
      paragraph('two', { parent_uuid: '', region: '', layout: 'layout_twocol' }),
      paragraph('a', { parent_uuid: 'two', region: 'first' }),
      paragraph('b', { parent_uuid: 'two', region: 'second' }),
      paragraph('c', { parent_uuid: 'two', region: 'first' }),
    ])
    expect(tree.map(({ paragraph: { id }, layout }) => [id, layout])).toEqual([
      ['text', ''],
      ['two', 'layout_twocol'],
    ])
    expect(tree[1].regions.first.map(({ id }) => id)).toEqual(['a', 'c'])
    expect(tree[1].regions.second.map(({ id }) => id)).toEqual(['b'])
  })

  test('keep a paragraph whose section is missing, or that has no layout', () => {
    // PHP sends an empty set of settings as a list.
    const loose = { id: 'loose', attributes: { behavior_settings: [] } }
    expect(
      lg.sections([paragraph('lost', { parent_uuid: 'gone', region: 'first' }), loose])
    ).toHaveLength(2)
  })
})

describe('how to reach a service', () => {
  test.each([
    [{ localgov_contact_us_online: 'https://example.com/form' }, { more: [{ label: 'Online' }] }],
    [{ localgov_opening_hours: { processed: '<p>9 to 5</p>' } }, { hours: '9 to 5' }],
    [{ localgov_link_to_map: { uri: 'https://example.com/map' } }, { more: [{ label: 'Map' }] }],
    [
      { localgov_address_first_line: 'Hall', localgov_address: { value: '1 High St\r\nTown' } },
      { address: ['Hall', '1 High St', 'Town'] },
    ],
  ])('is enough with only %j', (attributes, contact) => {
    expect(lg.contactOf(attributes)).toMatchObject(contact)
  })

  test('keeps every day of long opening hours', () => {
    const day = (name) => `<p>${name}: reception 9am to 5pm, telephone lines 8am to 6pm</p>`
    const processed = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map(day).join('')
    const { hours } = lg.contactOf({ localgov_opening_hours: { processed } })
    expect(hours).toContain('Friday: reception 9am to 5pm, telephone lines 8am to 6pm')
  })

  test('is nothing when an editor gave nothing', () => {
    expect(lg.contactOf({ localgov_phone: null })).toBeNull()
  })
})

describe('the links with the words a reader types', () => {
  const links = [
    { to: '/a', text: 'Registering a birth' },
    { to: '/b', text: 'Meals on wheels' },
    { to: '/c', text: 'Meals on wheels' },
  ]

  test('have them all, in any order and any case', () => {
    expect(lg.withWords(links, ' BIRTH reg ')).toEqual([links[0]])
    expect(lg.withWords(links, 'birth wheels')).toEqual([])
  })

  test('are there once for each title', () => {
    expect(lg.withWords(links, 'meals')).toEqual([links[1]])
  })

  test('are none when nothing is typed', () => {
    expect(lg.withWords(links, '  ')).toEqual([])
  })
})

test("a page's parts are its headings with an id", () => {
  const html =
    '<h2 id="cost">Cost &amp; times</h2><p>a</p><h2>No id</h2>\n<h2 class="a" id="b"><strong>Diets</strong></h2>'
  expect(lg.headingsOf(html)).toEqual([
    { to: '#cost', text: 'Cost & times' },
    { to: '#b', text: 'Diets' },
  ])
  expect(lg.headingsOf()).toEqual([])
})

test('a guide is short on a card, and other titles are whole', () => {
  expect(lg.taskTitle('Request support for an adult: step by step')).toBe(
    'Request support for an adult'
  )
  expect(lg.taskTitle('Council Tax: pay your bill')).toBe('Council Tax: pay your bill')
})
