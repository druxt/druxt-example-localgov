<template>
  <div>
    <iframe :src="src" :title="`Map of ${title}`" class="localgov-frame" loading="lazy" />
    <p class="utrecht-paragraph"><NldesignLink :to="to" text="View in OpenStreetMap" /></p>
  </div>
</template>

<script>
import theme from '~/mixins/theme'

export default {
  mixins: [theme],
  props: {
    title: { type: String, required: true },
    src: { type: String, required: true },
    to: { type: String, required: true },
  },
}
</script>
