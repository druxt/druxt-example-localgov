<template>
  <div class="localgov-nldesign-accordion">
    <div v-for="(panel, index) in panels" :key="index">
      <component :is="`h${level}`">
        <button
          type="button"
          :aria-expanded="!ready || open[index] ? 'true' : 'false'"
          :aria-controls="`${id}-${index}`"
          @click="$set(open, index, !open[index])"
        >
          {{ panel.title }}
        </button>
      </component>
      <div v-show="!ready || open[index]" :id="`${id}-${index}`" class="localgov-nldesign-accordion__content">
        <NldesignBasicContent :html="panel.html" />
      </div>
    </div>
  </div>
</template>

<script>
import panels from '~/mixins/panels'

export default {
  mixins: [panels],
  props: {
    id: { type: String, required: true },
    level: { type: Number, default: 3 },
    panels: { type: Array, default: () => [] },
  },
  data: () => ({ open: [] }),
}
</script>
