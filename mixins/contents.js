import theme from '~/mixins/theme'
import { startOf } from '~/utils/scroll'

// The props of every design's side navigation, which lists the parts of a page
// or the pages beside it, and which one a reader is at.
export default {
  mixins: [theme],
  props: {
    title: { type: String, required: true },
    items: { type: Array, default: () => [] },
  },
  data: () => ({ part: '' }),
  computed: {
    contents: ({ items }) => items.length > 0 && items.every(({ to }) => to.startsWith('#')),
    current: ({ $route, contents, part }) => (contents ? part : $route.path),
    /** What a screen reader says of the current one. */
    currentKind: ({ contents }) => (contents ? 'location' : 'page'),
  },
  mounted() {
    window.addEventListener('scroll', this.follow, { passive: true })
    this.follow()
  },
  beforeDestroy() {
    window.removeEventListener('scroll', this.follow)
  },
  methods: {
    /** Finds the part at the top of the window, as a reader scrolls. */
    follow() {
      if (!this.contents) return
      const parts = this.items
        .map(({ to }) => ({ to, part: document.getElementById(to.slice(1)) }))
        .filter(({ part }) => part)
        .map(({ part, to }) => ({
          to,
          start: startOf(part),
          top: part.getBoundingClientRect().top,
        }))
      const { innerHeight, scrollY } = window
      const isEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 2
      // The last parts of a page can't reach the top, so there the one that was
      // asked for counts, or the last.
      const asked = parts.find(({ to, top }) => to === this.$route.hash && top < innerHeight)
      const passed = parts.filter(({ start, top }) => top < start + 40)
      const at = isEnd && scrollY ? asked || parts[parts.length - 1] : passed[passed.length - 1]
      this.part = at ? at.to : ''
    },
  },
}
