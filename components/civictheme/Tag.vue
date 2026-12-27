<template>
  <span
    :class="[
      'ct-tag',
      themeClass,
      `ct-tag--${kind}`,
      icon && 'ct-tag--with-icon ct-tag--icon-before',
    ]"
    ><CivicthemeIcon v-if="icon" :symbol="icon" class="ct-tag__icon" /><slot
  /></span>
</template>

<script>
import theme from '~/mixins/theme'

export default {
  mixins: [theme],
  props: {
    kind: { type: String, default: 'primary' },
    icon: { type: String, default: '' },
  },
}
</script>
