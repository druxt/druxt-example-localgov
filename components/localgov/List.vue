<!-- Content that Drupal lists for a page, such as the pages below it. It asks
     Druxt for the collection, and the slot draws what came. Drupal gives a long
     list a page at a time. Druxt's client can ask for every page, and its store
     only for one, so this uses the client. -->
<template>
  <div class="localgov-stack"><slot v-if="items.length" :items="items" :media="media" /></div>
</template>

<script>
import resource from '~/mixins/resource'

export default {
  mixins: [resource],
  props: {
    /** The type of resource, or several to list together. */
    type: { type: [Array, String], required: true },
    /** JSON:API's filter, by field: what the field has to be. */
    filter: { type: Object, default: () => ({}) },
    include: { type: Array, default: () => [] },
    sort: { type: String, default: 'title' },
  },
  data: () => ({ found: [], items: [] }),
  async fetch() {
    const { filter, include, sort } = this
    const query = { filter, sort, ...(include.length && { include: include.join(',') }) }
    const answers = await Promise.all(
      []
        .concat(this.type)
        .map((type) => this.$druxt.getCollectionAll(type, query, this.$route.meta.langcode))
    )
    const pages = answers.flat().filter(Boolean)
    this.items = pages.flatMap(({ data }) => data || [])
    // Drupal sorts each type on its own, so several are put in order here.
    if (answers.length > 1)
      this.items.sort((a, b) => a.attributes.title.localeCompare(b.attributes.title))
    this.found = pages.flatMap(({ included }) => included || [])
  },
  computed: {
    key: ({ filter, type }) => JSON.stringify([type, filter]),
  },
  watch: {
    key() {
      this.$fetch()
    },
  },
  methods: {
    included({ id, type }) {
      return this.found.find((o) => o.id === id && o.type === type)
    },
  },
}
</script>
