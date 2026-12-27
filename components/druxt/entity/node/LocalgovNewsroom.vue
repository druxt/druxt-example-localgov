<template>
  <LocalgovPage :title="title" summary="The latest from the council.">
    <DruxtExampleNote
      match="/jsonapi/node/localgov_news_article"
      file="components/druxt/entity/node/LocalgovNewsroom.vue"
      body="The newsroom is one page in Drupal, and its articles are others. This file asks for the articles that belong to it, newest first, with their pictures in the same request."
    />
    <LocalgovList
      v-slot="{ items, media }"
      type="node--localgov_news_article"
      :filter="{ 'localgov_newsroom.id': entity.id }"
      :include="['field_media_image.field_media_image']"
      sort="-localgov_news_date"
    >
      <UiGrid v-slot="{ item }" :items="items">
        <UiPromoCard
          :title="item.attributes.title"
          :level="2"
          :to="pathOf(item)"
          :date="dateOf(item.attributes.localgov_news_date)"
          :summary="summaryOf(item)"
          :image="media('field_media_image', item)[0]"
        />
      </UiGrid>
    </LocalgovList>
  </LocalgovPage>
</template>

<script>
import node from '~/mixins/node'
import { dateOf, pathOf, summaryOf } from '~/utils/localgov'

export default {
  mixins: [node],
  methods: { dateOf, pathOf, summaryOf },
}
</script>
