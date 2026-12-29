<template>
  <LocalgovPage :title="title" :summary="attributes.body && attributes.body.summary">
    <UiBasicContent :html="body" />
    <LocalgovSections :paragraphs="components" />
    <UiCallout v-if="tasks.length" title="What would you like to do?" :links="tasks" />

    <template v-if="parent || headings.length > 1" #sidebar>
      <UiSideNavigation v-if="headings.length > 1" :title="$words.page.contents" :items="headings" />
      <LocalgovSection
        v-if="parent"
        :title="parent.attributes.title"
        type="node--localgov_services_page"
        :filter="{ 'localgov_services_parent.id': parent.id }"
      />
    </template>
  </LocalgovPage>
</template>

<script>
import node from '~/mixins/node'
import { headingsOf, linkOf } from '~/utils/localgov'

export default {
  mixins: [node],
  // An editor adds a component from Paragraphs Library, which keeps the
  // paragraph to use on many pages.
  druxt: {
    query: { include: ['localgov_services_parent', 'localgov_page_components.paragraphs'] },
  },
  computed: {
    components() {
      return this.related('localgov_page_components').flatMap((item) =>
        this.related('paragraphs', item)
      )
    },
    headings: ({ body }) => headingsOf(body),
    parent() {
      return this.related('localgov_services_parent')[0]
    },
    tasks: ({ attributes }) =>
      (attributes.localgov_common_tasks || []).map((link) => linkOf(link)).filter(Boolean),
  },
}
</script>
