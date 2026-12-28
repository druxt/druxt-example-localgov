<template>
  <NldesignNavigationCard
    :title="title"
    :to="to"
    :summary="summary"
    :image="image"
    :level="level"
    :new-window="newWindow"
  />
</template>

<script>
import card from '~/mixins/card'

export default {
  mixins: [card],
}
</script>
