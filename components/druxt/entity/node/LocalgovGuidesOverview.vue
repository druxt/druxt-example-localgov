<template>
  <LocalgovPage :title="title" section="Guide">
    <UiHeading v-if="attributes.localgov_guides_section_title">{{
      attributes.localgov_guides_section_title
    }}</UiHeading>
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
  druxt: { query: { include: ['localgov_guides_pages'] } },
  computed: {
    overview: ({ entity }) => entity,
    pagesField: () => 'localgov_guides_pages',
  },
}
</script>
