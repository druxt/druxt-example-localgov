<template>
  <LocalgovContact
    :title="attributes.localgov_contact_heading"
    :address="address"
    :email="attributes.localgov_contact_email"
    :website="linkOf(attributes.localgov_contact_twitter)"
  />
</template>

<script>
import paragraph from '~/mixins/paragraph'
import { addressLines, linkOf } from '~/utils/localgov'

export default {
  mixins: [paragraph],
  computed: {
    address: ({ attributes }) => addressLines(attributes.localgov_contact_address),
  },
  methods: { linkOf },
}
</script>
