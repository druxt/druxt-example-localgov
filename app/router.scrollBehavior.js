import { settled } from '~/plugins/smooth.client'
import { startOf } from '~/utils/scroll'

// Where a page starts: where a reader left it, at the part a link names, or at
// the top. Nuxt's own rule looks before Druxt has drawn the page, when there is
// nothing to go to yet.
export default async (to, from, saved) => {
  // A page that is loaded, or loaded again, is the browser's to place.
  if (!window.$nuxt || to === from) return false
  const isSamePage = to.path === from.path
  if (!isSamePage) await settled()
  if (saved) return saved
  const part = to.hash && document.getElementById(to.hash.slice(1))
  if (part) {
    const isStill = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    return {
      // Drupal's ids can have marks that mean something in a selector.
      selector: `#${CSS.escape(part.id)}`,
      offset: { x: 0, y: startOf(part) },
      behavior: isSamePage && !isStill ? 'smooth' : 'auto',
    }
  }
  // A filter changes the address and not the page, so a reader stays at the list.
  if (isSamePage && to.fullPath.split('#')[0] !== from.fullPath.split('#')[0]) return false
  return { x: 0, y: 0 }
}
