// The designs a visitor can choose from. Each one draws every Ui component
// the pages name, from its own folder in components/, over the same Drupal.
// They are in the order of their countries' names.
// modules/designs.js makes each stylesheet from the design's own kit.
export const DESIGNS = [
  { id: 'civictheme', name: 'CivicTheme', country: 'Australia', page: 'ct-page' },
  { id: 'sgds', name: 'SGDS', country: 'Singapore', page: 'localgov-sgds' },
  { id: 'govuk', name: 'GOV.UK Frontend', country: 'United Kingdom', page: 'govuk-template__body' },
  {
    id: 'uswds',
    name: 'U.S. Web Design System',
    country: 'United States',
    page: 'localgov-uswds',
  },
]

// TRY IT: step 4 of DEMO.md changes the design a visitor sees first.
const FIRST = 'govuk'

/**
 * A design by its id, and the one to start with for an id not in the list.
 *
 * @param {string} [id] - The id, from the address or a cookie.
 * @returns {{ id: string, name: string, country: string, page: string }} The design.
 */
export const designOf = (id) =>
  DESIGNS.find((design) => design.id === id) || DESIGNS.find(({ id }) => id === FIRST)

/**
 * What a cookie holds.
 *
 * @param {string} [cookies] - Every cookie, as the header or the browser has them.
 * @param {string} name - The one to read.
 * @returns {string} Its value, or nothing.
 */
export const cookieOf = (cookies, name) =>
  ((cookies || '').match(new RegExp(`(?:^|;\\s*)${name}=([^;]*)`)) || [])[1] || ''
