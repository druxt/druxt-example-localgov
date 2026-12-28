<template>
  <a :href="to" class="govuk-skip-link">{{ text }}</a>
</template>

<script>
import theme from '~/mixins/theme'

export default {
  mixins: [theme],
  props: {
    to: { type: String, default: '#main-content' },
    text: { type: String, default: 'Skip to main content' },
  },
}
</script>
