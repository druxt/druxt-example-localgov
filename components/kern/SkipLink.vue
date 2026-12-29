<template>
  <a :href="to" class="localgov-kern-skip kern-btn kern-btn--primary"
    ><span class="kern-label">{{ text }}</span></a
  >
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
