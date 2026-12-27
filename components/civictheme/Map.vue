<template>
  <div :class="['ct-map', themeClass]">
    <div class="ct-map__canvas">
      <iframe
        :src="src"
        :title="`Map of ${title}`"
        :class="['ct-iframe', themeClass, 'ct-map__iframe']"
        loading="lazy"
      />
    </div>
    <CivicthemeLink :to="to" text="View in OpenStreetMap" :theme="theme" class="ct-map__link" />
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
