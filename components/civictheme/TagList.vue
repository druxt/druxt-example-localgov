<template>
  <div v-if="tags.length" :class="['ct-tag-list', themeClass]">
    <CivicthemeItemList :items="tags" size="small" class="ct-tag-list__content">
      <template #default="{ item }"
        ><CivicthemeTag :theme="theme">{{ item }}</CivicthemeTag></template
      >
    </CivicthemeItemList>
  </div>
</template>

<script>
import theme from '~/mixins/theme'

export default {
  mixins: [theme],
  props: {
    tags: { type: Array, default: () => [] },
  },
}
</script>
