<template>
  <UiGrid
    v-slot="{ item }"
    :items="related('localgov_paragraphs')"
    :title="title"
    :level="level"
    :columns="2"
  >
    <UiFastFactCard
      :title="item.attributes.localgov_title"
      :html="(item.attributes.localgov_text || {}).processed"
    />
  </UiGrid>
</template>

<script>
import paragraph from '~/mixins/paragraph'

export default { mixins: [paragraph] }
</script>
