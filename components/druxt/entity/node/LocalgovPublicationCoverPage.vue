<template>
  <LocalgovPage :title="title" section="Publication">
    <template #banner><UiTagList theme="dark" :tags="dates" /></template>
    <LocalgovSections :paragraphs="related('localgov_publication_content')" />
    <UiGrid
      v-slot="{ item }"
      :items="related('localgov_publication')"
      title="Read the publication"
      :columns="2"
    >
      <UiNavigationCard :title="item.attributes.title" :to="pathOf(item)" />
    </UiGrid>
  </LocalgovPage>
</template>

<script>
import publication from '~/mixins/publication'
import { PUBLICATION } from '~/utils/includes'

export default {
  mixins: [publication],
  druxt: { query: { include: [...PUBLICATION, 'localgov_publication'] } },
}
</script>
