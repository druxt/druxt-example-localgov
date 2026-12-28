<!-- What an editor wrote, as the HTML Drupal sends. CivicTheme styles the
     headings, lists, tables and links inside it. -->
<template>
  <!-- eslint-disable vue/no-v-html -- HTML that Drupal's text format has filtered -->
  <div
    v-if="html"
    :class="[
      'ct-basic-content',
      themeClass,
      { 'ct-basic-content--with-background': withBackground },
    ]"
    @click="$followLink"
    v-html="html"
  />
</template>

<script>
import theme from '~/mixins/theme'

export default {
  mixins: [theme],
  props: {
    html: { type: String, default: '' },
    withBackground: { type: Boolean, default: false },
  },
}
</script>
