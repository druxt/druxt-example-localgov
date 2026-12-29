<template>
  <figure class="localgov-kern-figure">
    <img :src="image.src" :alt="image.alt" :width="image.width" :height="image.height" />
    <figcaption v-if="caption" class="kern-body kern-body--small">
      {{ caption }}
    </figcaption>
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
