// The "Find a service" button of a header, and the panel it opens.
export default {
  data: () => ({ finding: false }),
  watch: {
    $route() {
      this.finding = false
    },
  },
  methods: {
    async find() {
      this.finding = !this.finding
      await this.$nextTick()
      if (this.finding) this.$el.querySelector('#find').focus()
    },
    /** Closes the panel, and goes back to the button that opened it. */
    stopFinding() {
      this.finding = false
      this.$el.querySelector('[aria-controls="find-panel"]').focus()
    },
  },
}
