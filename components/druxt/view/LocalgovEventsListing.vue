<!-- The events page. Druxt hands it Drupal's view, which has the page's title.
     The view's rows are one for each date of an event that repeats, and come
     with no pictures, so this asks for the events themselves. The filter is in
     the address, so a filtered list can be shared. -->
<template>
  <LocalgovPage :title="title" summary="What is on, and where.">
    <DruxtExampleNote
      match="/jsonapi/node/localgov_event"
      file="components/druxt/view/LocalgovEventsListing.vue"
      body="In Drupal this page is a view. Druxt finds this file by the view's name, and the file asks for the events itself, so it can choose the pictures and the dates."
    />
    <LocalgovList
      v-slot="{ items, media }"
      class="localgov-filtered"
      type="node--localgov_event"
      :include="['localgov_event_image.field_media_image', 'localgov_event_categories']"
      sort="localgov_event_date.value"
    >
      <UiSingleFilter :items="filters(items)" />
      <UiGrid v-slot="{ item }" :items="shown(items)">
        <UiEventCard
          :title="item.attributes.title"
          :level="2"
          :to="pathOf(item)"
          :date="eventDate(item.attributes.localgov_event_date)"
          :summary="summaryOf(item)"
          :image="media('localgov_event_image', item)[0]"
        />
      </UiGrid>
    </LocalgovList>
  </LocalgovPage>
</template>

<script>
import { DruxtViewsViewMixin } from 'druxt-views'
import { eventDate, pathOf, summaryOf } from '~/utils/localgov'

export default {
  mixins: [DruxtViewsViewMixin],
  head() {
    return { title: `${this.title} | LocalGov Drupal` }
  },
  computed: {
    title: ({ display }) => (display.display_options || {}).title || '',
    year: ({ $route }) => $route.query.year || '',
  },
  methods: {
    eventDate,
    pathOf,
    summaryOf,
    /** The year its card says, in the event's own time zone. */
    yearOf: ({ attributes }) => (eventDate(attributes.localgov_event_date) || {}).year,
    filters(items) {
      return [...new Set(items.map(this.yearOf).filter(Boolean))].sort().map((year) => ({
        text: year,
        selected: year === this.year,
        to: { path: this.$route.path, query: year === this.year ? {} : { year } },
      }))
    },
    shown(items) {
      return this.year ? items.filter((item) => this.yearOf(item) === this.year) : items
    },
  },
}
</script>
