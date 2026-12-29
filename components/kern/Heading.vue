<template>
  <component :is="`h${level}`" :class="`kern-heading-${size}`"><slot /></component>
</template>

<script>
import theme from '~/mixins/theme'

const SIZES = { 1: 'display', 2: 'large', 3: 'medium' }

export default {
  mixins: [theme],
  props: {
    level: { type: Number, default: 2 },
  },
  computed: {
    size: ({ level }) => SIZES[level] || 'small',
  },
}
</script>
