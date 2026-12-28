<!-- The pages of a guide, of a set of steps, of a service or of a publication,
     beside each of them. -->
<template>
  <LocalgovList v-slot="{ items }" :type="type" :filter="filter" :sort="sort">
    <UiSideNavigation :title="title" :items="links(items)" />
  </LocalgovList>
</template>

<script>
import { nodeLink } from '~/utils/localgov'

export default {
  props: {
    title: { type: String, required: true },
    type: { type: String, required: true },
    filter: { type: Object, default: () => ({}) },
    sort: { type: String, default: 'title' },
    first: { type: Object, default: null },
  },
  methods: {
    links(items) {
      return [this.first, ...items.map(nodeLink)].filter(Boolean)
    },
  },
}
</script>
