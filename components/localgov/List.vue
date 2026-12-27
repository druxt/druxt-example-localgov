<!-- Content that Drupal lists for a page, such as the pages below it. It asks
     Druxt for the collection, and the slot draws what came. -->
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
    const query = [
      ...Object.entries(this.filter).map(
        ([field, value]) => `filter[${field}]=${encodeURIComponent(value)}`
      ),
      this.include.length && `include=${this.include.join(',')}`,
      `sort=${this.sort}`,
    ].filter(Boolean)
    const answers = await Promise.all(
      [].concat(this.type).map((type) => this.$druxt.getCollectionAll(type, query.join('&')))
    )
    // Drupal gives a long list a page at a time.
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
