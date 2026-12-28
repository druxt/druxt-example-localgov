<template>
  <UiFigure v-if="image" :image="image" :caption="caption" />
</template>

<script>
import paragraph from '~/mixins/paragraph'
import { plain } from '~/utils/localgov'

export default {
  mixins: [paragraph],
  computed: {
    caption: ({ attributes }) => plain((attributes.localgov_caption || {}).processed),
    image() {
      return this.media('localgov_image')[0]
    },
  },
}
</script>
