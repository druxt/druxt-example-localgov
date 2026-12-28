<template>
  <LocalgovPage :title="title">
    <UiBasicContent :html="body" />
    <template #sidebar>
      <LocalgovContact
        :address="addressLines(attributes.localgov_directory_address)"
        :phone="(attributes.localgov_directory_phone || {}).value"
        :email="attributes.localgov_directory_email || ''"
        :website="linkOf(attributes.localgov_directory_website)"
      />
    </template>
  </LocalgovPage>
</template>

<script>
import node from '~/mixins/node'
import { addressLines, linkOf } from '~/utils/localgov'

export default {
  mixins: [node],
  methods: { addressLines, linkOf },
}
</script>
