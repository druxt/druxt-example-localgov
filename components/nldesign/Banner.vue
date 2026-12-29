<!-- The top of a page: the trail to it, its title and its first words. -->
<template>
  <div :class="['localgov-nldesign-banner', { 'localgov-nldesign-banner--wide': wide && image }]">
    <div class="localgov-nldesign-width">
      <slot name="breadcrumb" />
      <div :class="['localgov-nldesign-banner__inner', { 'localgov-nldesign-banner__inner--image': image }]">
        <div class="localgov-nldesign-banner__words">
          <p v-if="section" class="utrecht-paragraph localgov-nldesign-banner__section">{{ section }}</p>
          <h1 class="utrecht-heading-1">{{ title }}</h1>
          <slot />
        </div>
        <img v-if="image" :src="image.src" :alt="image.alt" />
      </div>
    </div>
  </div>
</template>

<script>
import theme from '~/mixins/theme'

export default {
  mixins: [theme],
  props: {
    title: { type: String, required: true },
    section: { type: String, default: '' },
    image: { type: Object, default: null },
    /** Whether the picture is as wide as the page. */
    wide: { type: Boolean, default: false },
    background: { type: Object, default: null },
    decorative: { type: Boolean, default: true },
  },
}
</script>
