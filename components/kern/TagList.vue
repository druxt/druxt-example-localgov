<template>
  <ul v-if="tags.length" class="localgov-row">
    <li v-for="tag in tags" :key="tag" class="kern-badge kern-badge--small kern-badge--plain">
      <span class="kern-label kern-label--small">{{ tag }}</span>
    </li>
  </ul>
</template>

<script>
import theme from '~/mixins/theme'

export default {
  mixins: [theme],
  props: {
    tags: { type: Array, default: () => [] },
  },
}
</script>
