import { settled } from '~/plugins/smooth.client'

// Where a page starts: where a reader left it, at the part a link names, or at
// the top. Nuxt's own rule looks before Druxt has drawn the page, when there is
// nothing to go to yet.
export default async (to, from, saved) => {
  // A page that is loaded, or loaded again, is the browser's to place.
  if (!window.$nuxt || to === from) return false
  await settled()
  if (saved) return saved
  const part = to.hash && document.getElementById(to.hash.slice(1))
  if (!part) return { x: 0, y: 0 }
  // The menu stays at the top, so the part goes below it.
  return {
    selector: to.hash,
    offset: { x: 0, y: parseFloat(getComputedStyle(part).scrollMarginTop) },
  }
}
