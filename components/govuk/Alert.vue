<template>
  <div :class="`localgov-govuk-alert localgov-govuk-alert--${type}`" role="region" :aria-label="title">
    <div class="govuk-width-container">
      <h2 class="govuk-heading-m">{{ title }}</h2>
      <!-- eslint-disable-next-line vue/no-v-html -- HTML that Drupal's text format has filtered -->
      <div class="localgov-text" @click="$followLink" v-html="html" />
      <button
        v-if="canClose"
        type="button"
        class="localgov-govuk-alert__hide"
        :aria-label="`Hide: ${title}`"
        @click="$emit('close')"
      >
        Hide
      </button>
    </div>
  </div>
</template>

<script>
import theme from '~/mixins/theme'

export default {
  mixins: [theme],
  props: {
    title: { type: String, required: true },
    html: { type: String, default: '' },
    type: { type: String, default: 'information' },
    canClose: { type: Boolean, default: true },
  },
}
</script>
