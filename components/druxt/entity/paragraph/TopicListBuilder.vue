<template>
  <UiServiceCard v-if="links.length" :title="heading" :links="links" :level="2" />
</template>

<script>
import paragraph from '~/mixins/paragraph'
import { linkOf } from '~/utils/localgov'

export default {
  mixins: [paragraph],
  computed: {
    heading() {
      const [term] = this.related('topic_list_term')
      return this.attributes.topic_list_header || (term ? term.attributes.name : 'More')
    },
    links: ({ attributes }) =>
      (attributes.topic_list_links || []).map((link) => linkOf(link)).filter(Boolean),
  },
}
</script>
