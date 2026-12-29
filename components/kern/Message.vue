<template>
  <div :class="`kern-alert kern-alert--${kind}`" role="region" :aria-label="title">
    <div class="kern-alert__header">
      <span :class="`kern-icon kern-icon--${kind}`" aria-hidden="true" />
      <h3 class="kern-title">
        <NuxtLink v-if="to" :to="to" class="kern-link kern-link--no-visited-state">{{
          title
        }}</NuxtLink>
        <template v-else>{{ title }}</template>
      </h3>
    </div>
    <div v-if="$slots.default" class="kern-alert__body">
      <p class="kern-body"><slot /></p>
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
    kind: ({ type }) => ({ error: 'danger', success: type, warning: type })[type] || 'info',
  },
}
</script>
