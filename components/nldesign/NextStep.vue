<template>
  <nav class="localgov-nldesign-next" aria-label="Next page">
    <NldesignButton :to="to" :text="`Next: ${title}`" />
  </nav>
</template>

<script>
import theme from '~/mixins/theme'

export default {
  mixins: [theme],
  props: {
    title: { type: String, required: true },
    to: { type: String, required: true },
    summary: { type: String, default: '' },
  },
}
</script>
