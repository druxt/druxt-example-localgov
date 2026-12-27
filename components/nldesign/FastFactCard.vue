<template>
  <div :class="['localgov-nldesign-fact', { 'localgov-nldesign-fact--dark': theme === 'dark' }]">
    <p class="utrecht-heading-1">{{ title }}</p>
    <NldesignParagraph :html="html"><slot /></NldesignParagraph>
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
