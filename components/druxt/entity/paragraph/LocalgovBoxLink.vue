<template>
  <component
    :is="image ? 'UiSubjectCard' : 'UiNavigationCard'"
    v-if="link"
    :title="link.text"
    :to="link.to"
    :new-window="link.newWindow"
    :image="image"
    :theme="image ? 'dark' : 'light'"
  />
</template>

<script>
import paragraph from '~/mixins/paragraph'
import { linkOf } from '~/utils/localgov'

export default {
  mixins: [paragraph],
  computed: {
    image() {
      return this.media('localgov_image')[0] || null
    },
    link: ({ attributes }) =>
      linkOf(attributes.localgov_link, attributes.localgov_opens_in_a_new_window),
  },
}
</script>
