<template>
  <UiGrid v-slot="{ item }" :items="related('localgov_paragraphs')" :title="title" :level="level">
    <DruxtEntity :type="item.type" :uuid="item.id" :value="item" />
  </UiGrid>
</template>

<script>
import paragraph from '~/mixins/paragraph'

export default { mixins: [paragraph] }
</script>
