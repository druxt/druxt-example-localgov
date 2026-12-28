<template>
  <div
    :class="[
      'govuk-notification-banner',
      { 'govuk-notification-banner--success': type === 'success' },
    ]"
    role="region"
    :aria-label="title"
  >
    <div class="govuk-notification-banner__header">
      <p class="govuk-notification-banner__title">
        {{ { error: 'Problem', success: 'Success', warning: 'Warning' }[type] || 'Information' }}
      </p>
    </div>
    <div class="govuk-notification-banner__content">
      <p class="govuk-notification-banner__heading">
        <NuxtLink v-if="to" :to="to" class="govuk-notification-banner__link">{{ title }}</NuxtLink>
        <template v-else>{{ title }}</template>
      </p>
      <p v-if="$slots.default" class="govuk-body"><slot /></p>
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
