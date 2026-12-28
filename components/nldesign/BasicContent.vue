<!-- An editor's HTML. The kit's utrecht-html class gives its plain tags their look. -->
<template>
  <!-- eslint-disable-next-line vue/no-v-html -- HTML that Drupal's text format has filtered -->
  <div v-if="html" class="utrecht-html localgov-text" @click="$followLink" v-html="html" />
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
