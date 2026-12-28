<template>
  <UiAttachment title="Documents" :files="media('localgov_documents')" />
</template>

<script>
import paragraph from '~/mixins/paragraph'

export default { mixins: [paragraph] }
</script>
