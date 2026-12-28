<template>
  <LocalgovPage :title="title" section="Service update">
    <UiMessage :title="status.text" :type="status.type" />
    <UiBasicContent :html="body" />
  </LocalgovPage>
</template>

<script>
import node from '~/mixins/node'
import { SERVICE_STATUS } from '~/utils/localgov'

export default {
  mixins: [node],
  computed: {
    status: ({ attributes }) =>
      SERVICE_STATUS[attributes.localgov_service_status] || {
        text: 'Service update',
        type: 'information',
      },
  },
}
</script>
