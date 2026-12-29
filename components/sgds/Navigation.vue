<!-- A menu as a plain list of links, or as a line of them. -->
<template>
  <nav :class="`localgov-sgds-links localgov-sgds-links--${type}`" :aria-label="name">
    <h2 v-if="title">{{ title }}</h2>
    <ul>
      <li v-for="item in items" :key="item.to">
        <SgdsLink :to="item.to" :text="item.text" />
      </li>
    </ul>
  </nav>
</template>

<script>
import theme from '~/mixins/theme'

export default {
  mixins: [theme],
  props: {
    items: { type: Array, default: () => [] },
    name: { type: String, required: true },
    title: { type: String, default: '' },
    type: { type: String, default: 'none' },
    variant: { type: String, default: '' },
  },
}
</script>
