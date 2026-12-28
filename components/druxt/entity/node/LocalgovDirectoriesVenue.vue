<template>
  <LocalgovPage :title="title">
    <UiBasicContent :html="body" />
    <UiMap v-if="map" :title="title" :src="map.src" :to="map.to" />
    <template #sidebar>
      <LocalgovContact
        :address="address"
        :phone="(attributes.localgov_directory_phone || {}).value"
        :email="attributes.localgov_directory_email || ''"
        :website="linkOf(attributes.localgov_directory_website)"
      />
    </template>
  </LocalgovPage>
</template>

<script>
import node from '~/mixins/node'
import { addressLines, linkOf, mapOf } from '~/utils/localgov'

export default {
  mixins: [node],
  druxt: { query: { include: ['localgov_location'] } },
  computed: {
    address: ({ place }) => addressLines(place.postal_address),
    map: ({ place }) => mapOf(place.location),
    place() {
      return (this.related('localgov_location')[0] || {}).attributes || {}
    },
  },
  methods: { linkOf },
}
</script>
