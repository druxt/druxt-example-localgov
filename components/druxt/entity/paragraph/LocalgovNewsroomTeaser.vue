<template>
  <UiPromoCard
    :title="attributes.localgov_newsroom_teaser_title || ''"
    :to="(link || {}).to"
    :summary="attributes.localgov_newsroom_teaser_summary"
    :image="image"
    :tags="['News']"
  />
</template>

<script>
import paragraph from '~/mixins/paragraph'
import { linkOf } from '~/utils/localgov'

export default {
  mixins: [paragraph],
  computed: {
    image() {
      return this.media('localgov_newsroom_teaser_image')[0] || null
    },
    link: ({ attributes }) => linkOf(attributes.localgov_newsroom_teaser_link),
  },
}
</script>
