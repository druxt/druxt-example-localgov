<template>
  <UiPromo
    :title="attributes.localgov_header_text || ''"
    :level="level"
    :html="(attributes.localgov_body_text || {}).processed"
    :link="link"
    theme="dark"
    :style="
      image
        ? { backgroundImage: `linear-gradient(#00000099, #00000099), url('${image.src}')` }
        : null
    "
    class="localgov-call-out"
  />
</template>

<script>
import paragraph from '~/mixins/paragraph'
import { linkOf } from '~/utils/localgov'

export default {
  mixins: [paragraph],
  computed: {
    image() {
      return this.media('localgov_background_image')[0]
    },
    link: ({ attributes }) =>
      linkOf(attributes.localgov_button, attributes.localgov_opens_in_a_new_window),
  },
}
</script>
