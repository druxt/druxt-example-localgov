<template>
  <div :class="`usa-alert usa-alert--${kind}`" role="region" :aria-label="title">
    <div class="usa-alert__body">
      <h3 class="usa-alert__heading">
        <NuxtLink v-if="to" :to="to" class="usa-link">{{ title }}</NuxtLink>
        <template v-else>{{ title }}</template>
      </h3>
      <p v-if="$slots.default" class="usa-alert__text"><slot /></p>
    </div>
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
  computed: {
    kind: ({ type }) => (type === 'information' ? 'info' : type),
  },
}
</script>
