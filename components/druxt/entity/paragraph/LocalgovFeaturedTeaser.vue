<template>
  <UiPromoCard :title="title" :to="(link || {}).to" :summary="summary" :image="image" />
</template>

<script>
import paragraph from '~/mixins/paragraph'
import { linkOf, plain } from '~/utils/localgov'

export default {
  mixins: [paragraph],
  computed: {
    image() {
      return this.media('localgov_image')[0] || null
    },
    link: ({ attributes }) => linkOf(attributes.localgov_link),
    summary: ({ attributes }) => plain((attributes.localgov_text || {}).processed),
  },
}
</script>
