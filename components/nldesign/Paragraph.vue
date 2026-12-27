<template>
  <!-- eslint-disable-next-line vue/no-v-html -- HTML that Drupal's text format has filtered -->
  <div v-if="html" class="utrecht-html localgov-text" @click="$followLink" v-html="html" />
  <p
    v-else
    :class="[
      'utrecht-paragraph',
      { 'utrecht-paragraph--lead': size === 'large', 'utrecht-paragraph--small': size === 'small' },
    ]"
  >
    <slot />
  </p>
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
}
</script>
