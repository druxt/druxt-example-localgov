<template>
  <div>
    <UiHeading v-if="title" :level="level">{{ title }}</UiHeading>
    <UiAccordion :id="`accordion-${entity.id}`" :panels="panels" :level="level + 1" />
  </div>
</template>

<script>
import paragraph from '~/mixins/paragraph'

export default {
  mixins: [paragraph],
  computed: {
    panels() {
      return this.related('localgov_paragraphs').map(({ attributes }) => ({
        title: attributes.localgov_title,
        html: attributes.localgov_body_text.processed,
      }))
    },
  },
}
</script>
