<template>
  <iframe :src="src" :title="title" class="localgov-frame" loading="lazy" allowfullscreen />
</template>

<script>
import theme from '~/mixins/theme'

export default {
  mixins: [theme],
  props: {
    src: { type: String, required: true },
    title: { type: String, required: true },
  },
}
</script>
