<!-- The top of a page: the trail to it, its title and its first words. -->
<template>
  <div class="govuk-width-container localgov-govuk-banner">
    <slot name="breadcrumb" />
    <div :class="['localgov-govuk-banner__inner', { 'localgov-govuk-banner__inner--image': image }]">
      <div>
        <span v-if="section" class="govuk-caption-xl">{{ section }}</span>
        <h1 class="govuk-heading-xl">{{ title }}</h1>
        <slot />
      </div>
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
    background: { type: Object, default: null },
    decorative: { type: Boolean, default: true },
  },
}
</script>
