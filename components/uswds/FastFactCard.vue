<template>
  <div
    :class="[
      'usa-summary-box localgov-uswds-fact',
      { 'usa-dark-background localgov-uswds-dark': theme === 'dark' },
    ]"
  >
    <p class="font-heading-xl">{{ title }}</p>
    <UswdsParagraph :html="html"><slot /></UswdsParagraph>
  </div>
</template>

<script>
import theme from '~/mixins/theme'

export default {
  mixins: [theme],
  props: {
    title: { type: String, required: true },
    html: { type: String, default: '' },
  },
}
</script>
