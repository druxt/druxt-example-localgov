<template>
  <!-- eslint-disable-next-line vue/no-v-html -- HTML that Drupal's text format has filtered -->
  <div v-if="html" class="localgov-text" @click="$followLink" v-html="html" />
  <p
    v-else
    :class="[
      'kern-body',
      { 'kern-body--lead': size === 'large', 'kern-body--small': size === 'small' },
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
