<template>
  <LocalgovPage :title="chapterTitle(entity)" :section="section">
    <UiBasicContent :html="body" />
    <div class="localgov-row">
      <UiButton :text="$words.steps[done.includes(to) ? 'unmark' : 'mark']" @click="mark" />
      <UiButton v-if="next" :to="next.to" :text="$words.steps.next(next.text)" kind="secondary" />
    </div>
    <template #sidebar><UiSteps :title="$words.steps.title" :steps="steps" /></template>
  </LocalgovPage>
</template>

<script>
import { mapState } from 'vuex'
import guide from '~/mixins/guide'
import node from '~/mixins/node'

export default {
  mixins: [node, guide],
  druxt: { query: { include: ['localgov_step_parent.localgov_step_by_step_pages'] } },
  computed: {
    ...mapState('steps', ['done']),
    /** The guide, as store/steps.js keeps it. The first chapter is its overview. */
    followed() {
      const [{ text = '', to = '' } = {}, ...steps] = this.chapters
      return { title: text.replace(/: step by step$/i, ''), to, steps }
    },
    overview() {
      return this.related('localgov_step_parent')[0]
    },
    pagesField: () => 'localgov_step_by_step_pages',
    section: ({ $words, followed: { steps, title }, to }) => {
      const at = steps.findIndex((step) => step.to === to)
      return at < 0 ? title : $words.steps.of(title, at + 1, steps.length)
    },
    steps: ({ done, followed, to }) =>
      followed.steps.map((step) => ({
        ...step,
        current: step.to === to,
        done: done.includes(step.to),
      })),
  },
  methods: {
    mark() {
      this.$store.commit('steps/mark', { guide: this.followed, step: this.to })
    },
  },
}
</script>
