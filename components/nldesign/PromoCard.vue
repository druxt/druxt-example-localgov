<template>
  <NldesignNavigationCard
    :title="title"
    :to="to"
    :summary="summary"
    :image="image"
    :level="level"
    :new-window="newWindow"
    :date="date"
    :tags="tags"
  />
</template>

<script>
import card from '~/mixins/card'

export default {
  mixins: [card],
  props: {
    date: { type: Object, default: null },
    tags: { type: Array, default: () => [] },
  },
}
</script>
