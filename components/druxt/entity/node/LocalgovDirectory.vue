<!-- A directory: its entries, which a reader can narrow by its facets. The
     filter is in the address, so a filtered list can be shared. -->
<template>
  <LocalgovPage :title="title" :summary="summary">
    <DruxtExampleNote
      file="components/druxt/entity/node/LocalgovDirectory.vue"
      body="An editor chose what this directory lists and what it can be narrowed by. The filters work on the entries the page already has, and each one is a link, so it works with no JavaScript."
    />
    <UiBasicContent :html="body" />
    <LocalgovList
      v-if="types.length"
      v-slot="{ items }"
      class="localgov-filtered"
      :type="types.map((type) => `node--${type}`)"
      :filter="{ 'localgov_directory_channels.id': entity.id }"
    >
      <UiSingleFilter :items="filters(items)" />
      <UiGrid v-slot="{ item }" :items="shown(items)">
        <UiPromoCard :title="item.attributes.title" :level="2" :to="pathOf(item)" :summary="summaryOf(item)" />
      </UiGrid>
    </LocalgovList>
  </LocalgovPage>
</template>

<script>
import node from '~/mixins/node'
import { pathOf, summaryOf } from '~/utils/localgov'

export default {
  mixins: [node],
  data: () => ({ names: {} }),
  // The facets' names. A visitor sees them in the list of facets, and an entry
  // only has their ids.
  async fetch() {
    const answers = await Promise.all(
      this.facetTypes.map((type) =>
        this.$druxt.getCollectionAll(`localgov_directories_facets--${type}`, '', this.langcode)
      )
    )
    this.names = Object.fromEntries(
      answers
        .flat()
        .flatMap(({ data }) => data || [])
        .map(({ attributes, id }) => [id, attributes.title])
    )
  },
  computed: {
    chosen: ({ $route }) => $route.query.facet || '',
    facetTypes: ({ entity }) =>
      (((entity.relationships || {}).localgov_directory_facets_enable || {}).data || [])
        .map(({ meta }) => (meta || {}).drupal_internal__target_id)
        .filter(Boolean),
    types: ({ entity }) =>
      (((entity.relationships || {}).localgov_directory_channel_types || {}).data || [])
        .map(({ meta }) => (meta || {}).drupal_internal__target_id)
        .filter(Boolean),
  },
  methods: {
    pathOf,
    summaryOf,
    facets: ({ relationships }) =>
      ((relationships.localgov_directory_facets_select || {}).data || []).map(({ id }) => id),
    filters(items) {
      const ids = [...new Set(items.flatMap(this.facets))].filter((id) => this.names[id])
      return ids
        .map((id) => ({
          text: this.names[id],
          selected: id === this.chosen,
          to: { path: this.$route.path, query: id === this.chosen ? {} : { facet: id } },
        }))
        .sort((a, b) => a.text.localeCompare(b.text))
    },
    shown(items) {
      return this.chosen ? items.filter((item) => this.facets(item).includes(this.chosen)) : items
    },
  },
}
</script>
