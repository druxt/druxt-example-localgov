<!-- The front page of a subsite, and of this site: its banner, its sections,
     then the pages in it. -->
<template>
  <LocalgovPage
    :title="banner.title || title"
    :summary="banner.text || attributes.localgov_subsites_summary"
    :image="banner.image"
  >
    <DruxtExampleNote
      file="components/druxt/entity/node/LocalgovSubsitesOverview.vue"
      body="Drupal calls this page a subsite, and an editor built it from blocks. Druxt finds a Vue file for the page and for each block by the names Drupal gives them. Turn on Components in the bar to see which file draws what."
    />
    <LocalgovSections :paragraphs="related('localgov_subsites_content')" />
    <LocalgovList
      v-slot="{ items }"
      type="node--localgov_subsites_page"
      :filter="{ 'localgov_subsites_parent.id': entity.id }"
    >
      <UiGrid v-slot="{ item }" :items="items" :title="`More in ${title}`">
        <UiNavigationCard
          :title="item.attributes.title"
          :to="pathOf(item)"
          :summary="item.attributes.localgov_subsites_summary || ''"
        />
      </UiGrid>
    </LocalgovList>
  </LocalgovPage>
</template>

<script>
import subsite from '~/mixins/subsite'
import { SUBSITE_FRONT } from '~/utils/includes'

export default {
  mixins: [subsite],
  druxt: { query: { include: SUBSITE_FRONT } },
}
</script>
