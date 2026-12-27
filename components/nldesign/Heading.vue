<template>
  <component :is="`h${level}`" :class="`utrecht-heading-${level}`"><slot /></component>
</template>

<script>
import theme from '~/mixins/theme'

export default {
  mixins: [theme],
  props: {
    level: { type: Number, default: 2 },
  },
}
</script>
