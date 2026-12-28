<template>
  <LocalgovPage :title="title" :image="image">
    <template v-if="date" #banner>
      <UiTagList theme="dark" :tags="[date.text, date.hours]" />
    </template>
    <UiBasicContent :html="body" />
    <UiMap v-if="map" :title="title" :src="map.src" :to="map.to" />
    <template #sidebar>
      <LocalgovContact title="Details" :address="address" :more="details" />
      <UiButton v-if="action" :to="action.to" :text="action.text" />
    </template>
  </LocalgovPage>
</template>

<script>
import node from '~/mixins/node'
import { addressLines, eventDate, linkOf, mapOf } from '~/utils/localgov'

export default {
  mixins: [node],
  druxt: {
    query: {
      include: [
        'localgov_event_image.field_media_image',
        'localgov_event_location',
        'localgov_event_categories',
        'localgov_event_price',
      ],
    },
  },
  computed: {
    action: ({ attributes }) => linkOf(attributes.localgov_event_call_to_action),
    address: ({ place }) => addressLines(place.postal_address),
    date: ({ attributes }) => eventDate(attributes.localgov_event_date),
    details() {
      return [
        this.date && { label: 'When', lines: [this.date.text, this.date.hours] },
        ...['Categories', 'Price'].map((label) => ({
          label,
          lines: this.related(`localgov_event_${label.toLowerCase()}`).map(
            ({ attributes }) => attributes.name
          ),
        })),
      ].filter((row) => row && row.lines.length)
    },
    image() {
      return this.media('localgov_event_image')[0]
    },
    map: ({ place }) => mapOf(place.location),
    place() {
      return (this.related('localgov_event_location')[0] || {}).attributes || {}
    },
  },
}
</script>
