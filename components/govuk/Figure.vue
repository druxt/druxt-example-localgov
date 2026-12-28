<template>
  <figure class="localgov-govuk-figure">
    <img :src="image.src" :alt="image.alt" :width="image.width" :height="image.height" />
    <figcaption v-if="caption" class="govuk-body-s">{{ caption }}</figcaption>
  </figure>
</template>

<script>
import theme from '~/mixins/theme'

export default {
  mixins: [theme],
  props: {
    image: { type: Object, required: true },
    caption: { type: String, default: '' },
  },
}
</script>
