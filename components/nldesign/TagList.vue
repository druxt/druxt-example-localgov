<template>
  <ul v-if="tags.length" class="localgov-row">
    <li v-for="tag in tags" :key="tag" class="localgov-nldesign-tag">{{ tag }}</li>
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
