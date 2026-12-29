const pixels = (element, name) => parseFloat(getComputedStyle(element)[name]) || 0

/**
 * Where a part of the page starts once a reader goes to it: below the tools'
 * bar and the menu, which both stay at the top.
 *
 * @param {Element} part - The part, such as a heading.
 * @returns {number} The pixels from the top of the window.
 */
export const startOf = (part) =>
  pixels(part, 'scrollMarginTop') + pixels(document.documentElement, 'scrollPaddingTop')
