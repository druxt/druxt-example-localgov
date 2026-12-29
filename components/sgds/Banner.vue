<!-- The top of a page: the trail to it, its title and its first words. -->
<template>
  <div :class="['localgov-sgds-banner', { 'localgov-sgds-banner--wide': wide && image }]">
    <div class="localgov-sgds-width">
      <slot name="breadcrumb" />
      <div :class="['localgov-sgds-banner__inner', { 'localgov-sgds-banner__inner--image': image }]">
        <div class="localgov-sgds-banner__words">
          <p v-if="section">{{ section }}</p>
          <h1>{{ title }}</h1>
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
    /** Whether the page is a step of a guide. */
    guide: { type: Boolean, default: false },
    background: { type: Object, default: null },
    decorative: { type: Boolean, default: true },
  },
}
</script>
