<template>
  <LocalgovPage :title="title" section="Step by step">
    <UiBasicContent :html="body" />
    <UiGrid
      v-slot="{ item, index }"
      :items="related('localgov_step_by_step_pages')"
      title="The steps"
      :columns="1"
    >
      <UiNavigationCard
        :title="`${index + 1}. ${chapterTitle(item)}`"
        :to="pathOf(item)"
        :summary="plain((item.attributes.localgov_step_summary || {}).processed)"
      />
    </UiGrid>
  </LocalgovPage>
</template>

<script>
import guide from '~/mixins/guide'
import node from '~/mixins/node'
import { pathOf, plain } from '~/utils/localgov'

export default {
  mixins: [node, guide],
  druxt: { query: { include: ['localgov_step_by_step_pages'] } },
  computed: {
    overview: ({ entity }) => entity,
    pagesField: () => 'localgov_step_by_step_pages',
  },
  methods: { pathOf, plain },
}
</script>
