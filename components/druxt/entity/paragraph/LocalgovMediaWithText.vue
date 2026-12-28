<template>
  <UiCampaign
    v-if="beside"
    :title="title"
    :level="level"
    :html="html"
    :image="video ? null : picture"
    :links="link ? [link] : []"
    :side="attributes.localgov_media_position"
    :theme="theme"
  >
    <template v-if="video" #media><UiVideoPlayer :src="video" :title="picture.title" /></template>
  </UiCampaign>
  <div
    v-else
    :class="['localgov-media-text', `localgov-media-text--${attributes.localgov_media_position}`]"
  >
    <div v-if="picture" class="localgov-media-text__media">
      <UiVideoPlayer v-if="video" :src="video" :title="picture.title" />
      <UiFigure v-else :image="picture" />
    </div>
    <div>
      <UiHeading v-if="title" :level="level">{{ title }}</UiHeading>
      <UiBasicContent :html="html" />
      <UiButton v-if="link" :to="link.to" :text="link.text" :new-window="link.newWindow" />
    </div>
  </div>
</template>

<script>
import paragraph from '~/mixins/paragraph'
import { linkOf, videoPlayer } from '~/utils/localgov'

export default {
  mixins: [paragraph],
  computed: {
    beside: ({ attributes }) => ['left', 'right'].includes(attributes.localgov_media_position),
    html: ({ attributes }) => (attributes.localgov_text || {}).processed || '',
    link: ({ attributes }) =>
      linkOf(attributes.localgov_link, attributes.localgov_opens_in_a_new_window),
    picture() {
      return this.media('localgov_media_item')[0]
    },
    theme: ({ attributes }) =>
      attributes.localgov_media_with_text_style === 'featured' ? 'dark' : 'light',
    video: ({ picture }) => videoPlayer((picture || {}).video),
  },
}
</script>
