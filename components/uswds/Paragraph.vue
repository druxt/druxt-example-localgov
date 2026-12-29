<template>
  <UswdsBasicContent v-if="html" :html="html" />
  <p v-else :class="{ 'usa-intro': size === 'large' }"><slot /></p>
</template>

<script>
import theme from '~/mixins/theme'

export default {
  mixins: [theme],
  props: {
    html: { type: String, default: '' },
    size: { type: String, default: 'regular' },
    noMargin: { type: Boolean, default: false },
  },
}
</script>
