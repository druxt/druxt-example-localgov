<template>
  <component :is="`h${level}`" :class="`font-heading-${size}`"><slot /></component>
</template>

<script>
import theme from '~/mixins/theme'

export default {
  mixins: [theme],
  props: {
    level: { type: Number, default: 2 },
  },
  computed: {
    size: ({ level }) => ['2xl', 'xl', 'lg'][level - 1] || 'md',
  },
}
</script>
