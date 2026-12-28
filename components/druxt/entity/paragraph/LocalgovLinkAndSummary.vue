<template>
  <UiNavigationCard
    v-if="link"
    :title="link.text"
    :to="link.to"
    :new-window="link.newWindow"
    :summary="attributes.localgov_summary || ''"
  />
</template>

<script>
import paragraph from '~/mixins/paragraph'
import { linkOf } from '~/utils/localgov'

export default {
  mixins: [paragraph],
  computed: {
    link: ({ attributes }) =>
      linkOf(attributes.localgov_link, attributes.localgov_opens_in_a_new_window),
  },
}
</script>
