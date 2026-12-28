<template>
  <div :class="['ct-video-player', themeClass]">
    <div class="ct-video-player__wrapper">
      <iframe
        :src="src"
        :title="title"
        :class="['ct-iframe', themeClass]"
        loading="lazy"
        allowfullscreen
      />
    </div>
  </div>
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
