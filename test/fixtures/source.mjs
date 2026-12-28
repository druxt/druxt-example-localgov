import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { pathToFileURL } from 'node:url'

const { resolve } = createRequire(import.meta.url)

/**
 * Loads one of the site's own modules. Nuxt compiles these files as modules.
 * Node reads a .js file here as CommonJS, so each is loaded from its text, and
 * Druxt, where one imports it, from the site's own packages.
 *
 * @param {string} path - The file, from the root of the repository.
 * @returns {Promise<object>} What the module exports.
 */
export const load = (path) => {
  const druxt = pathToFileURL(resolve('druxt')).href
  const source = readFileSync(new URL(`../../${path}`, import.meta.url), 'utf8').replace(
    "from 'druxt'",
    `from '${druxt}'`
  )
  return import(`data:text/javascript,${encodeURIComponent(source)}`)
}
