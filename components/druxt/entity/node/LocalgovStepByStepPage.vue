<template>
  <LocalgovPage :title="chapterTitle(entity)">
    <UiBasicContent :html="body" />
    <UiNextStep v-if="next" :title="`Next: ${next.text}`" :to="next.to" />
    <template #sidebar><UiSideNavigation title="Step by step" :items="chapters" /></template>
  </LocalgovPage>
</template>

<script>
import guide from '~/mixins/guide'
import node from '~/mixins/node'

export default {
  mixins: [node, guide],
  druxt: { query: { include: ['localgov_step_parent.localgov_step_by_step_pages'] } },
  computed: {
    overview() {
      return this.related('localgov_step_parent')[0]
    },
    pagesField: () => 'localgov_step_by_step_pages',
  },
}
</script>
