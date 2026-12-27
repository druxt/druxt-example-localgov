import theme from './theme'

// A line of links, some of which open a panel with the links below them.
export default {
  mixins: [theme],
  data: () => ({ open: null }),
  watch: {
    $route() {
      this.open = null
    },
  },
  mounted() {
    document.addEventListener('click', this.outside)
  },
  beforeDestroy() {
    document.removeEventListener('click', this.outside)
  },
  methods: {
    active(item) {
      return [item, ...(item.below || [])].some(
        ({ to }) => to && (this.$route.path === to || this.$route.path.startsWith(`${to}/`))
      )
    },
    outside({ target }) {
      if (!this.$el.contains(target)) this.open = null
    },
    toggle(index) {
      this.open = this.open === index ? null : index
    },
    /** Closes a panel once the keyboard has moved past it. */
    leave(index, { currentTarget, relatedTarget }) {
      if (relatedTarget && this.open === index && !currentTarget.contains(relatedTarget))
        this.open = null
    },
  },
}
