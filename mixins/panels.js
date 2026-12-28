import theme from './theme'

// Panels that fold away, one at a time or side by side. The server sends all of
// them open, so a visitor whose scripts never run can still read them, and they
// fold once the site is running.
export default {
  mixins: [theme],
  data: () => ({ ready: false }),
  mounted() {
    this.ready = true
  },
}
