<template>
  <figure :class="['ct-figure', themeClass]">
    <img
      :src="image.src"
      :alt="image.alt"
      :width="image.width"
      :height="image.height"
      class="ct-image ct-figure__image"
    />
    <figcaption v-if="caption" class="ct-figure__caption">
      <CivicthemeIcon symbol="image" size="regular" class="ct-figure__caption-icon" />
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
