<template>
  <div :class="['localgov-govuk-fact', { 'localgov-govuk-fact--dark': theme === 'dark' }]">
    <p class="govuk-heading-xl">{{ title }}</p>
    <GovukParagraph :html="html"><slot /></GovukParagraph>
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
