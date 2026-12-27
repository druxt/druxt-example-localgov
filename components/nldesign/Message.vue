<template>
  <div
    :class="`utrecht-alert utrecht-alert--${{ error: 'error', success: 'ok', warning: 'warning' }[type] || 'info'}`"
    role="region"
    :aria-label="title"
  >
    <div class="utrecht-alert__content">
      <div class="utrecht-alert__message">
        <h3 class="utrecht-heading-4">
          <NuxtLink v-if="to" :to="to" class="utrecht-link utrecht-link--html-a">{{
            title
          }}</NuxtLink>
          <template v-else>{{ title }}</template>
        </h3>
        <p v-if="$slots.default" class="utrecht-paragraph"><slot /></p>
      </div>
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
}
</script>
