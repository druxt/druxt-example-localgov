<template>
  <div :class="['localgov-sgds-fact', { 'localgov-sgds-fact--dark': theme === 'dark' }]">
    <p class="localgov-sgds-fact__title">{{ title }}</p>
    <SgdsParagraph :html="html"><slot /></SgdsParagraph>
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
