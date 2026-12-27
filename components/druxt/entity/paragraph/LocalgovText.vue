<template>
  <UiBasicContent :html="(attributes.localgov_text || {}).processed" />
</template>

<script>
import paragraph from '~/mixins/paragraph'

export default { mixins: [paragraph] }
</script>
