<template>
  <nav v-if="items.length" class="localgov-sgds-filter" :aria-label="title">
    <h2>{{ title }}</h2>
    <ul class="localgov-row">
      <li v-for="item in items" :key="item.text">
        <NuxtLink
          :to="item.to"
          :class="['localgov-sgds-chip', { 'localgov-sgds-chip--on': item.selected }]"
          :aria-current="item.selected ? 'true' : null"
          >{{ item.text }}<span v-if="item.selected" aria-hidden="true"> ✕</span></NuxtLink
        >
      </li>
    </ul>
  </nav>
</template>

<script>
import theme from '~/mixins/theme'

export default {
  mixins: [theme],
  props: {
    title: { type: String, default: 'Filter results by:' },
    items: { type: Array, default: () => [] },
  },
}
</script>
