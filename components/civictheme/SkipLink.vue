<template>
  <div :class="['ct-skip-link', themeClass]">
    <a
      :href="to"
      :class="['ct-link', themeClass, 'ct-skip-link__link', 'ct-visually-hidden', 'ct-focusable']"
      >{{ text }}</a
    >
  </div>
</template>

<script>
import theme from '~/mixins/theme'

export default {
  mixins: [theme],
  props: {
    to: { type: String, default: '#main-content' },
    text: { type: String, default: 'Skip to main content' },
  },
}
</script>
