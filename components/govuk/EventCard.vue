<template>
  <GovukNavigationCard
    :title="title"
    :to="to"
    :summary="summary"
    :image="image"
    :level="level"
    :new-window="newWindow"
    :date="date"
    :tags="tags"
  >
    <p v-if="location" class="govuk-body-s">{{ location }}</p>
  </GovukNavigationCard>
</template>

<script>
import card from '~/mixins/card'

export default {
  mixins: [card],
  props: {
    date: { type: Object, default: null },
    location: { type: String, default: '' },
    tags: { type: Array, default: () => [] },
  },
}
</script>
