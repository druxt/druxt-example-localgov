// LocalGov Drupal's fields, as the parts the Ui components take.
import { getLinkUrl } from 'druxt'

// Words an editor adds to a link, which each design's design says its own way.
const NEW_TAB = /\s*\(opens (?:in )?(?:a )?new (?:tab|window)\)\s*$/i

/**
 * A link field's value as a component takes it. "Go to GitHub (opens new tab)"
 * is "Go to GitHub", in a new window.
 *
 * @param {object} [link] - The value: its words, and where it goes.
 * @param {boolean} [newWindow] - Whether it opens in a new window.
 * @returns {{ to: string, text: string, newWindow: boolean }|null} The link.
 */
export const linkOf = (link, newWindow = false) => {
  const to = getLinkUrl(link) || ''
  if (!to) return null
  const text = link.title || to
  return { to, text: text.replace(NEW_TAB, ''), newWindow: !!newWindow || NEW_TAB.test(text) }
}

/**
 * Where a node, or anything else with a path, lives.
 *
 * @param {object} [resource] - The JSON:API resource.
 * @returns {string} Its path.
 */
export const pathOf = (resource) => {
  const { drupal_internal__nid: nid, path } = (resource || {}).attributes || {}
  return (path || {}).alias || (nid ? `/node/${nid}` : '')
}

/**
 * A node as a link: its title, and its address.
 *
 * @param {object} resource - The JSON:API resource.
 * @returns {{ to: string, text: string }} The link.
 */
export const nodeLink = (resource) => ({ to: pathOf(resource), text: resource.attributes.title })

/**
 * The links whose text has every word asked for, once each.
 *
 * @param {{ to: string, text: string }[]} links - The links.
 * @param {string} words - What a reader typed.
 * @returns {{ to: string, text: string }[]} Those that match, or none for no words.
 */
export const withWords = (links, words) => {
  const wanted = words.toLowerCase().split(/\s+/).filter(Boolean)
  if (!wanted.length) return []
  const matches = links.filter(({ text }) =>
    wanted.every((word) => text.toLowerCase().includes(word))
  )
  // An editor can have two pages with one title, and the demo does.
  return matches.filter(({ text }, at) => matches.findIndex((one) => one.text === text) === at)
}

/**
 * The words of some HTML, for a card or a meta tag.
 *
 * @param {string} [html] - The HTML.
 * @param {number} [length] - The most characters to give.
 * @returns {string} The words, cut after a whole one.
 */
export const plain = (html, length = 200) => {
  const text = (html || '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&#0?39;|&rsquo;/g, '’')
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim()
  return text.length > length ? `${text.slice(0, length).replace(/\s+\S*$/, '')}…` : text
}

/**
 * The parts of a page, as links to them. Drupal gives each heading its `id`.
 *
 * @param {string} [html] - The page's HTML.
 * @returns {{ to: string, text: string }[]} A link for each heading 2.
 */
export const headingsOf = (html) =>
  [...(html || '').matchAll(/<h2[^>]*\sid="([^"]+)"[^>]*>(.*?)<\/h2>/gs)].map(([, id, text]) => ({
    to: `#${id}`,
    text: plain(text),
  }))

/**
 * A guide's title without the words that say it is one, as a card is short.
 *
 * @param {string} title - Such as "Request support for an adult: step by step".
 * @returns {string} The title.
 */
export const taskTitle = (title) => title.replace(/: step by step$/i, '')

/**
 * A node's summary: the one an editor wrote, or the start of its body.
 *
 * @param {object} [resource] - The JSON:API resource.
 * @returns {string} The words.
 */
export const summaryOf = (resource) => {
  const { body } = (resource || {}).attributes || {}
  return plain((body || {}).summary || (body || {}).processed)
}

/**
 * A page's title and meta tags, from Drupal's Metatag module. It lists its
 * schema.org data with them, which is for a script of its own and is no meta tag.
 *
 * @param {object[]} [metatag] - The node's `metatag`.
 * @param {string} title - The node's own title, for a page with none there.
 * @returns {{ title: string, meta: object[] }} What Nuxt's `head` takes.
 */
export const headOf = (metatag, title) => {
  const tags = (Array.isArray(metatag) ? metatag : [])
    .filter((item) => item && item.tag === 'meta')
    .map(({ attributes }) => attributes)
    .filter((attributes) => attributes && !attributes.schema_metatag)
  const own = tags.find(({ name }) => name === 'title')
  return {
    title: own ? own.content : title,
    meta: tags
      .filter((tag) => tag !== own)
      .map((tag) => ({ hid: tag.name || tag.property, ...tag })),
  }
}

/**
 * A day, for a reader and for a machine. The words are the same on the server
 * and in the browser, whatever the time zone of either.
 *
 * @param {string} [value] - The date Drupal sends.
 * @param {string} [timeZone] - The zone to say it in.
 * @returns {{ iso: string, text: string }|null} The date.
 */
export const dateOf = (value, timeZone = 'UTC') => {
  const date = value ? new Date(value) : null
  if (!date || Number.isNaN(date.getTime())) return null
  return {
    iso: value,
    text: date.toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone,
    }),
  }
}

/**
 * When an event is: its day and its hours, in the event's own time zone.
 *
 * @param {object} [value] - A Smart Date value: a start, an end and a zone.
 * @returns {{ iso: string, text: string, hours: string, year: string }|null} The time.
 */
export const eventDate = (value) => {
  const { end_value: end, timezone, value: start } = value || {}
  const timeZone = timezone || 'Europe/London'
  const day = dateOf(start, timeZone)
  if (!day) return null
  const last = dateOf(end, timeZone)
  const hour = (at) =>
    new Date(at).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone })
  return {
    iso: start,
    text: last && last.text !== day.text ? `${day.text} to ${last.text}` : day.text,
    hours: end ? `${hour(start)} to ${hour(end)}` : hour(start),
    year: day.text.slice(-4),
  }
}

/**
 * An address on its lines.
 *
 * @param {object} [address] - An Address value.
 * @returns {string[]} The lines that have something on them.
 */
export const addressLines = (address) =>
  ['address_line1', 'address_line2', 'locality', 'administrative_area', 'postal_code']
    .map((line) => (address || {})[line])
    .filter(Boolean)

/**
 * How to reach the people behind a page of services.
 *
 * @param {object} attributes - The node's attributes.
 * @returns {object|null} What <LocalgovContact> takes, or null with nothing to say.
 */
export const contactOf = (attributes) => {
  const online = attributes.localgov_contact_us_online
  const map = linkOf(attributes.localgov_link_to_map)
  const contact = {
    address: [
      attributes.localgov_address_first_line,
      ...((attributes.localgov_address || {}).value || '').split(/\r?\n/),
    ].filter(Boolean),
    phone: attributes.localgov_phone || '',
    email: attributes.localgov_email_address || '',
    hours: plain((attributes.localgov_opening_hours || {}).processed, Infinity),
    more: [
      online && { label: 'Online', to: online, text: 'Contact us online' },
      map && { label: 'Map', to: map.to, text: 'See it on a map' },
    ].filter(Boolean),
  }
  return Object.values(contact).some(({ length }) => length) ? contact : null
}

/**
 * What a size in bytes is called.
 *
 * @param {number} [bytes] - The size.
 * @returns {string} The size, as in "13 KB".
 */
export const fileSize = (bytes) => {
  if (!bytes) return ''
  return bytes < 1024 * 1024
    ? `${Math.max(1, Math.round(bytes / 1024))} KB`
    : `${(bytes / 1024 / 1024).toFixed(1)} MB`
}

/**
 * The player for a video on YouTube or Vimeo.
 *
 * @param {string} [url] - The video's address.
 * @returns {string} The address of its player, or nothing for another site.
 */
export const videoPlayer = (url) => {
  const youtube = /(?:youtube\.com\/watch\?(?:.*&)?v=|youtu\.be\/)([\w-]+)/.exec(url || '')
  if (youtube) return `https://www.youtube-nocookie.com/embed/${youtube[1]}`
  const vimeo = /vimeo\.com\/(\d+)/.exec(url || '')
  return vimeo ? `https://player.vimeo.com/video/${vimeo[1]}` : ''
}

/**
 * A map of a place, from OpenStreetMap.
 *
 * @param {{ lat: number, lon: number }} [place] - Its middle.
 * @returns {{ src: string, to: string }|null} The map's frame, and its page.
 */
export const mapOf = ({ lat, lon } = {}) => {
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null
  const box = [lon - 0.02, lat - 0.01, lon + 0.02, lat + 0.01].map((n) => n.toFixed(5)).join(',')
  return {
    src: `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(box)}&layer=mapnik&marker=${lat}%2C${lon}`,
    to: `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=14/${lat}/${lon}`,
  }
}

/** The statuses LocalGov gives a service, as kinds of message. */
export const SERVICE_STATUS = {
  '0-severe-impact': { text: 'Severe impact', type: 'error' },
  '1-has-issues': { text: 'Has issues', type: 'warning' },
  '2-no-issues': { text: 'No issues', type: 'success' },
}

/**
 * The kind of notice an alert banner is, from LocalGov's own.
 *
 * @param {string} [type] - The banner's type, as in "20--minor".
 * @returns {string} One of the kinds of alert.
 */
export const alertType = (type) =>
  ({ '20--minor': 'warning', '50--major': 'error' })[type] || 'information'

/**
 * Whether an alert banner is for a page. Drupal's condition is a list of
 * paths, each with `*` for anything, and no list means every page.
 *
 * @param {object} [visibility] - The banner's `visibility`.
 * @param {string|string[]} path - The page's path, or every path it has.
 * @param {boolean} [front] - Whether it is the front page.
 * @returns {boolean} True when the banner shows there.
 */
export const alertShows = (visibility, path, front = false) => {
  const { negate, pages } = (visibility || {}).request_path || {}
  const patterns = (pages || '')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
  if (!patterns.length) return true
  const matches = patterns.some((pattern) => {
    if (pattern === '<front>') return front
    const expression = pattern
      .split('*')
      .map((part) => part.replace(/[.+?^${}()|[\]\\]/g, '\\$&'))
      .join('.*')
    const isIt = new RegExp(`^${expression}$`, 'i')
    return [path].flat().some((one) => isIt.test(one))
  })
  // Drupal sends the setting as the text of a checkbox: "0" is off.
  return Number(negate) ? !matches : matches
}

/**
 * Layout Paragraphs' tree. Drupal sends an editor's sections as one flat list,
 * and each paragraph says which section it is in, and in which column.
 *
 * @param {object[]} paragraphs - The paragraphs, in order.
 * @returns {object[]} Those in no section, each section with its `regions`.
 */
export const sections = (paragraphs) => {
  const layout = (paragraph) =>
    ((paragraph.attributes || {}).behavior_settings || {}).layout_paragraphs || {}
  const ids = new Set(paragraphs.map(({ id }) => id))
  const top = paragraphs.filter((paragraph) => !ids.has(layout(paragraph).parent_uuid))
  return top.map((paragraph) => {
    const regions = {}
    for (const child of paragraphs) {
      const { parent_uuid: parent, region } = layout(child)
      if (parent !== paragraph.id) continue
      regions[region] = [...(regions[region] || []), child]
    }
    return { paragraph, layout: layout(paragraph).layout || '', regions }
  })
}
