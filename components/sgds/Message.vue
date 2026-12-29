<template>
  <div :class="`localgov-sgds-message localgov-sgds-alert--${type}`" role="region" :aria-label="title">
    <h3>
      <NuxtLink v-if="to" :to="to">{{ title }}</NuxtLink>
      <template v-else>{{ title }}</template>
    </h3>
    <p v-if="$slots.default"><slot /></p>
  </div>
</template>

<script>
import theme from '~/mixins/theme'

export default {
  mixins: [theme],
  props: {
    title: { type: String, required: true },
    to: { type: String, default: '' },
    type: { type: String, default: 'information' },
  },
}
</script>
