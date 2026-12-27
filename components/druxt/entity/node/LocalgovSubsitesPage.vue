<template>
  <LocalgovPage
    :title="title"
    :summary="banner.text || attributes.localgov_subsites_summary"
    :image="banner.image"
  >
    <LocalgovSections :paragraphs="related('localgov_subsites_content')" />
    <LocalgovList
      v-if="parent"
      v-slot="{ items }"
      type="node--localgov_subsites_page"
      :filter="{ 'localgov_subsites_parent.id': parent.id }"
    >
      <UiGrid
        v-slot="{ item }"
        :items="items.filter(({ id }) => id !== entity.id)"
        :title="`More in ${parent.attributes.title}`"
      >
        <UiNavigationCard :title="item.attributes.title" :to="pathOf(item)" />
      </UiGrid>
    </LocalgovList>
  </LocalgovPage>
</template>

<script>
import subsite from '~/mixins/subsite'
import { SUBSITE } from '~/utils/includes'

export default {
  mixins: [subsite],
  druxt: { query: { include: [...SUBSITE, 'localgov_subsites_parent'] } },
  computed: {
    parent() {
      return this.related('localgov_subsites_parent')[0]
    },
  },
}
</script>
