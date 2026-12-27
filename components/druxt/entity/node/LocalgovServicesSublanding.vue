<template>
  <LocalgovPage :title="title" :summary="attributes.body && attributes.body.summary">
    <UiBasicContent :html="body" />
    <LocalgovList
      v-slot="{ items }"
      :type="children"
      :filter="{ 'localgov_services_parent.id': entity.id }"
    >
      <UiGrid v-slot="{ item }" :items="items">
        <UiNavigationCard
          :title="item.attributes.title"
          :level="2"
          :to="pathOf(item)"
          :summary="summaryOf(item)"
        />
      </UiGrid>
    </LocalgovList>
    <DruxtEntity
      v-for="topic in related('localgov_topics')"
      :key="topic.id"
      :type="topic.type"
      :uuid="topic.id"
      :value="topic"
    />
  </LocalgovPage>
</template>

<script>
import node from '~/mixins/node'
import { pathOf, summaryOf } from '~/utils/localgov'

export default {
  mixins: [node],
  druxt: { query: { include: ['localgov_topics.topic_list_term'] } },
  computed: {
    children: () =>
      [
        'localgov_services_page',
        'localgov_guides_overview',
        'localgov_step_by_step_overview',
        'localgov_directory',
      ].map((type) => `node--${type}`),
  },
  methods: { pathOf, summaryOf },
}
</script>
