<template>
  <figure class="localgov-nldesign-figure">
    <img :src="image.src" :alt="image.alt" :width="image.width" :height="image.height" />
    <figcaption v-if="caption" class="utrecht-paragraph utrecht-paragraph--small">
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
