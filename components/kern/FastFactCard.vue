<template>
  <div :class="['localgov-kern-fact', { 'localgov-kern-fact--dark': theme === 'dark' }]">
    <p class="kern-heading-display">{{ title }}</p>
    <KernParagraph :html="html"><slot /></KernParagraph>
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
