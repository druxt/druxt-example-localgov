<template>
  <nav v-if="items.length" class="localgov-nldesign-side" :aria-label="title">
    <h2 class="utrecht-heading-4">{{ title }}</h2>
    <ul>
      <li v-for="item in items" :key="item.to">
        <NuxtLink :to="item.to" :aria-current="item.to === $route.path ? 'page' : null">{{
          item.text
        }}</NuxtLink>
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
