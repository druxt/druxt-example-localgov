<template>
  <LocalgovPage :title="overview ? overview.attributes.title : title" section="Guide">
    <UiHeading>{{ chapterTitle(entity) }}</UiHeading>
    <UiBasicContent :html="body" />
    <UiNextStep v-if="next" :title="`Next: ${next.text}`" :to="next.to" />
    <template #sidebar><UiSideNavigation title="In this guide" :items="chapters" /></template>
  </LocalgovPage>
</template>

<script>
import guide from '~/mixins/guide'
import node from '~/mixins/node'

export default {
  mixins: [node, guide],
  druxt: { query: { include: ['localgov_guides_parent.localgov_guides_pages'] } },
  computed: {
    overview() {
      return this.related('localgov_guides_parent')[0]
    },
    pagesField: () => 'localgov_guides_pages',
  },
}
</script>
