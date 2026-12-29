<template>
  <ul v-if="items.length" class="usa-button-group">
    <li v-for="(item, index) in items" :key="index" class="usa-button-group__item">
      <slot :item="item" :index="index" />
    </li>
  </ul>
</template>

<script>
import theme from '~/mixins/theme'

export default {
  mixins: [theme],
  props: {
    items: { type: Array, default: () => [] },
    direction: { type: String, default: 'horizontal' },
    size: { type: String, default: 'regular' },
    noGap: { type: Boolean, default: false },
  },
}
</script>
