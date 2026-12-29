<template>
  <nav v-if="items.length" :aria-label="title">
    <h2 class="kern-title">{{ title }}</h2>
    <ul class="kern-nav kern-nav--vertical">
      <li v-for="item in items" :key="item.to">
        <NuxtLink
          :to="item.to"
          class="kern-nav__link"
          :aria-current="item.to === $route.path ? 'page' : null"
          ><span class="kern-label">{{ item.text }}</span></NuxtLink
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
    title: { type: String, required: true },
    items: { type: Array, default: () => [] },
  },
}
</script>
