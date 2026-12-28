<!-- Words in one of CivicTheme's sizes: plain text in the slot, or the HTML
     Drupal made of what an editor wrote. -->
<template>
  <!-- eslint-disable vue/no-v-html -- HTML that Drupal's text format has filtered -->
  <div v-if="html" :class="classes" @click="$followLink" v-html="html" />
  <div v-else :class="classes"><slot /></div>
</template>

<script>
import theme from '~/mixins/theme'

export default {
  mixins: [theme],
  props: {
    html: { type: String, default: '' },
    size: { type: String, default: 'regular' },
    noMargin: { type: Boolean, default: false },
  },
  computed: {
    classes: ({ noMargin, size, themeClass }) => [
      'ct-paragraph',
      themeClass,
      `ct-paragraph--${size}`,
      { 'ct-paragraph--no-margin': noMargin },
    ],
  },
}
</script>
