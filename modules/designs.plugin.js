import Vue from 'vue'
import { cookieOf, designOf } from '~/designs'

const COOKIE = 'localgov-design'

// Each design's components, by name.
const read = (context) =>
  Object.fromEntries(context.keys().map((file) => [file.slice(2, -4), context(file).default]))
const COMPONENTS = {
  civictheme: read(require.context('~/components/civictheme', false, /\.vue$/)),
  nldesign: read(require.context('~/components/nldesign', false, /\.vue$/)),
  govuk: read(require.context('~/components/govuk', false, /\.vue$/)),
}

// <UiBanner> is the banner of the design a visitor chose, and so on.
for (const name of Object.keys(COMPONENTS.govuk)) {
  Vue.component(`Ui${name}`, {
    functional: true,
    render: (h, { children, data, parent }) =>
      h(COMPONENTS[parent.$design.id][name], data, children),
  })
}

/** Waits for a stylesheet, so a page is never seen without one. */
const loaded = (href) =>
  new Promise((resolve) => {
    const link = document.createElement('link')
    Object.assign(link, { as: 'style', href, onerror: resolve, onload: resolve, rel: 'preload' })
    document.head.appendChild(link)
  })

// The choice is in the address, as ?design=nldesign, or else in a cookie,
// so the server draws the page the same way the browser does.
export default ({ app, query, req, res }, inject) => {
  const cookies = process.server ? req && req.headers.cookie : document.cookie
  const state = Vue.observable({ id: designOf(query.design || cookieOf(cookies, COOKIE)).id })
  const cookie = () => `${COOKIE}=${state.id};path=/;max-age=31536000;samesite=lax`
  // A choice in the address holds on the next page too.
  if (res && query.design) res.setHeader('Set-Cookie', cookie())
  const css = (id) => `/_designs/${id}.css?<%= options.version %>`

  inject('design', {
    get id() {
      return state.id
    },
    get css() {
      return css(state.id)
    },
    get name() {
      return designOf(state.id).name
    },
    get page() {
      return designOf(state.id).page
    },
    async choose(id) {
      await loaded(css(id))
      state.id = designOf(id).id
      document.cookie = cookie()
      // An earlier choice in the address would win when the page loads again.
      const { design, ...rest } = app.router.currentRoute.query
      if (design) app.router.replace({ hash: app.router.currentRoute.hash, query: rest })
    },
  })
}
