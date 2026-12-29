<!-- The top of a page: the trail to it, its title and its first words. On the
     front page they are in the kit's hero. -->
<template>
  <section v-if="wide && image" class="usa-hero localgov-uswds-hero">
    <img :src="image.src" :alt="image.alt" />
    <div class="grid-container">
      <div class="usa-hero__callout">
        <h1 class="usa-hero__heading">
          <span class="usa-hero__heading--alt">{{ words[0] }}</span> {{ words[1] }}
        </h1>
        <slot />
      </div>
    </div>
  </section>
  <div v-else class="grid-container localgov-uswds-banner">
    <slot name="breadcrumb" />
    <div v-if="!guide" class="localgov-uswds-banner__words">
      <p v-if="section" class="text-base-dark">{{ section }}</p>
      <h1 class="font-heading-2xl">{{ title }}</h1>
      <slot />
      <img v-if="image" :src="image.src" :alt="image.alt" />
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
    /** Whether the page is a step of a guide, which has its title in the list of steps. */
    guide: { type: Boolean, default: false },
    background: { type: Object, default: null },
    decorative: { type: Boolean, default: true },
  },
  computed: {
    /** The kit's hero has a heading in two colours: "Welcome to the", then the rest. */
    words: ({ title }) => (title.match(/^(.+? the) (.+)$/) || ['', '', title]).slice(1),
  },
}
</script>
