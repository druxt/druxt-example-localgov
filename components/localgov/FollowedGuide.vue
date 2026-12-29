<!-- The guide a reader is part of the way through, at the bottom of every other
     page. It is in the layout, so it stays as the pages change. The browser
     keeps it, and the server knows nothing of it: it is read once the page is
     up, so that both draw the same page first. -->
<template>
  <div v-if="shown" class="localgov-follow" role="region" :aria-label="$words.steps.following">
    <div class="localgov-follow__inner">
      <div class="localgov-follow__dashes" aria-hidden="true">
        <span
          v-for="{ to } in guide.steps"
          :key="to"
          :class="{ 'localgov-follow__done': done.includes(to) }"
        />
      </div>
      <p>
        {{ guide.title }}
        <strong>{{ status }}</strong>
      </p>
      <UiButton :to="(guide.steps[next] || guide).to" :text="$words.steps.back" kind="secondary" />
      <button type="button" :aria-label="$words.steps.stop" @click="stop">
        <LocalgovIcon name="close" />
      </button>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapState } from 'vuex'

const KEY = 'localgov-steps'

export default {
  computed: {
    ...mapState('steps', ['done', 'guide']),
    ...mapGetters('steps', ['next']),
    /** Not on the guide's own pages, which say where the reader is. */
    shown: ({ $route, guide }) =>
      guide && ![guide, ...guide.steps].some(({ to }) => to === $route.path),
    status: ({ $words, guide: { steps }, next }) =>
      next < 0
        ? $words.steps.all(steps.length)
        : $words.steps.nextStep(next + 1, steps[next].text),
  },
  mounted() {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY))
      if (saved) this.$store.commit('steps/restore', saved)
    } catch {
      // The browser keeps nothing for this site, so there is no guide yet.
    }
    this.$watch(() => ({ done: this.done, guide: this.guide }), this.save)
  },
  methods: {
    save(steps) {
      try {
        localStorage.setItem(KEY, JSON.stringify(steps))
      } catch {
        // The guide is followed until the page is loaded again.
      }
    },
    stop() {
      this.$store.commit('steps/stop')
      // The button is gone, so the keyboard goes to the page.
      document.getElementById('main-content').focus({ preventScroll: true })
    },
  },
}
</script>
