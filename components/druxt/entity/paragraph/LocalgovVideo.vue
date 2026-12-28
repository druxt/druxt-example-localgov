<template>
  <UiVideoPlayer v-if="player" :src="player" :title="video.title" />
</template>

<script>
import paragraph from '~/mixins/paragraph'
import { videoPlayer } from '~/utils/localgov'

export default {
  mixins: [paragraph],
  computed: {
    player: ({ video }) => videoPlayer((video || {}).video),
    video() {
      return this.media('localgov_video')[0]
    },
  },
}
</script>
