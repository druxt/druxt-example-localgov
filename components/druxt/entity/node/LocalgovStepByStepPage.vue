<template>
  <LocalgovPage :title="chapterTitle(entity)" :section="section">
    <UiBasicContent :html="body" />
    <div class="localgov-row">
      <UiButton :text="$words.steps[done.includes(to) ? 'unmark' : 'mark']" @click="mark" />
      <UiButton v-if="next" :to="next.to" :text="$words.steps.next(next.text)" kind="secondary" />
    </div>
    <template #steps>
      <UiSteps :title="$words.steps.title" :guide="followed.title" :steps="steps" />
    </template>
  </LocalgovPage>
</template>

<script>
import { mapState } from 'vuex'
import guide from '~/mixins/guide'
import node from '~/mixins/node'
import { plain } from '~/utils/localgov'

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
    steps() {
      const pages = this.related(this.pagesField, this.overview)
      return this.followed.steps.map((step, index) => ({
        ...step,
        current: step.to === this.to,
        done: this.done.includes(step.to),
        summary: plain((pages[index].attributes.localgov_step_summary || {}).processed),
      }))
    },
  },
  methods: {
    mark() {
      this.$store.commit('steps/mark', { guide: this.followed, step: this.to })
    },
  },
}
</script>
