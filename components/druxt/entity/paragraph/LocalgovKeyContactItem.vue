<template>
  <LocalgovContact :title="title" :email="attributes.localgov_contact_email" :website="link" />
</template>

<script>
import paragraph from '~/mixins/paragraph'
import { linkOf } from '~/utils/localgov'

export default {
  mixins: [paragraph],
  computed: {
    link: ({ attributes }) => linkOf(attributes.localgov_link),
  },
}
</script>
