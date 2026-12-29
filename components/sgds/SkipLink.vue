<template>
  <a :href="to" class="localgov-sgds-skip localgov-sgds-button localgov-sgds-button--primary">{{
    text
  }}</a>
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
