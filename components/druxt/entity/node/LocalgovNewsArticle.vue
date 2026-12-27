<template>
  <LocalgovPage :title="title" :image="media('field_media_image')[0]">
    <template #banner><UiTagList theme="dark" :tags="tags" /></template>
    <UiBasicContent :html="body" />
    <UiGrid v-slot="{ item }" :items="related('localgov_news_related')" title="Related news">
      <UiPromoCard
        :title="item.attributes.title"
        :to="pathOf(item)"
        :date="dateOf(item.attributes.localgov_news_date)"
        :image="media('field_media_image', item)[0]"
      />
    </UiGrid>
  </LocalgovPage>
</template>

<script>
import node from '~/mixins/node'
import { dateOf, pathOf } from '~/utils/localgov'

export default {
  mixins: [node],
  druxt: {
    query: {
      include: [
        'field_media_image.field_media_image',
        'localgov_news_categories',
        'localgov_news_related.field_media_image.field_media_image',
      ],
    },
  },
  computed: {
    tags() {
      const date = dateOf(this.attributes.localgov_news_date)
      return [
        date && date.text,
        ...this.related('localgov_news_categories').map(({ attributes }) => attributes.name),
      ].filter(Boolean)
    },
  },
  methods: { dateOf, pathOf },
}
</script>
