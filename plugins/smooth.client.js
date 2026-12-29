// Moves from one page to the next: the browser keeps the old page in view until
// Druxt has drawn the new one, then fades one into the other. The header and the
// guide a reader follows stay as they are, as they are in the layout. A reader
// who asked for less motion, or an older browser, goes straight to the page.

/** The most to wait for a page, in ms, before it is shown as it is. */
const MOST = 1500

const pause = () => new Promise((resolve) => setTimeout(resolve, 20))

/** Waits until nothing on the page is still being fetched. */
export const settled = async () => {
  const until = Date.now() + MOST
  do await pause()
  while (window.$nuxt.isFetching && Date.now() < until)
}

export default ({ app: { router } }) => {
  router.beforeResolve((to, from, next) => {
    const plain =
      !window.$nuxt ||
      to.path === from.path ||
      !document.startViewTransition ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (plain) return next()
    const { finished, ready } = document.startViewTransition(async () => {
      next()
      await settled()
      // app/router.scrollBehavior.js puts the page in its place now.
      await pause()
    })
    // One that the next page overtakes is no fault.
    for (const end of [finished, ready]) end.catch(() => {})
  })
}
