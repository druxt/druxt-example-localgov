<!-- An editor's HTML. designs/govuk.css gives its plain tags GOV.UK's look. -->
<template>
  <!-- eslint-disable-next-line vue/no-v-html -- HTML that Drupal's text format has filtered -->
  <div v-if="html" class="localgov-text" @click="$followLink" v-html="html" />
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
