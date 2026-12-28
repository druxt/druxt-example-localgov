<template>
  <LocalgovPage :title="title" section="Publication">
    <template #banner><UiTagList theme="dark" :tags="dates" /></template>
    <LocalgovSections :paragraphs="related('localgov_publication_content')" />
    <template #sidebar>
      <LocalgovList
        v-slot="{ items }"
        type="node--localgov_publication_page"
        sort="drupal_internal__nid"
      >
        <UiSideNavigation title="In this publication" :items="chapters(items)" />
      </LocalgovList>
    </template>
  </LocalgovPage>
</template>

<script>
import publication from '~/mixins/publication'
import { nodeLink } from '~/utils/localgov'

export default {
  mixins: [publication],
  methods: {
    /** Drupal keeps the pages in a book, and gives each one an address below the first. */
    chapters(items) {
      const links = items.map(nodeLink)
      const first = links.find(({ to }) => this.to === to || this.to.startsWith(`${to}/`))
      return first ? links.filter(({ to }) => to === first.to || to.startsWith(`${first.to}/`)) : []
    },
  },
}
</script>
