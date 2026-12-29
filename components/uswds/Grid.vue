<template>
  <div v-if="items.length" class="localgov-uswds-grid">
    <UswdsHeading v-if="title" :level="level">{{ title }}</UswdsHeading>
    <div :class="`localgov-grid localgov-grid--${columns}`">
      <div v-for="(item, index) in items" :key="item.id || index"><slot :item="item" :index="index" /></div>
    </div>
  </div>
</template>

<script>
import theme from '~/mixins/theme'

export default {
  mixins: [theme],
  props: {
    items: { type: Array, default: () => [] },
    title: { type: String, default: '' },
    level: { type: Number, default: 2 },
    columns: { type: Number, default: 3 },
  },
}
</script>
