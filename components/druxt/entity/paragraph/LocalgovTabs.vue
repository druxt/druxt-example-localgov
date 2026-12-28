<template>
  <div>
    <UiHeading v-if="title" :level="level">{{ title }}</UiHeading>
    <UiTabs :id="`tabs-${entity.id}`" :panels="panels" />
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
