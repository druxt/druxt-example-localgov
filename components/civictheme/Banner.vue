<!-- The top of a page: the trail to it, its title and its first words, with a
     picture beside them or behind them. -->
<template>
  <div :class="['ct-banner', themeClass, { 'ct-banner--decorative': decorative, 'localgov-banner--wide': wide && image }]">
    <div class="ct-banner__wrapper">
      <div
        class="ct-banner__inner"
        :style="background ? { backgroundImage: `url('${background.src}')` } : null"
      >
        <div class="container">
          <div v-if="$slots.breadcrumb" class="row">
            <div :class="column">
              <div class="ct-banner__breadcrumb"><slot name="breadcrumb" /></div>
            </div>
          </div>
          <div v-if="section" class="row">
            <div :class="column">
              <p :class="['ct-heading', themeClass, 'ct-banner__site-section']">{{ section }}</p>
            </div>
          </div>
          <div class="row">
            <div :class="column">
              <CivicthemeHeading :level="1" :theme="theme" class="ct-banner__title">{{
                title
              }}</CivicthemeHeading>
            </div>
          </div>
          <div v-if="$slots.default" class="row">
            <div :class="column">
              <div class="ct-banner__content"><slot /></div>
            </div>
          </div>
        </div>
      </div>
      <div v-if="image" class="ct-banner__featured-image__wrapper">
        <img :src="image.src" :alt="image.alt" class="ct-image ct-banner__featured-image" />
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
  computed: {
    column: ({ image }) => (image ? 'col-xxs-12 col-m-6' : 'col-xxs-12'),
  },
}
</script>
