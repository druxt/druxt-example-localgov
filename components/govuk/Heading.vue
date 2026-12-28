<template>
  <component :is="`h${level}`" :class="`govuk-heading-${['xl', 'l', 'm', 's'][level - 1] || 's'}`"
    ><slot
  /></component>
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
