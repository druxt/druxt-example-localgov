<!-- KERN folds its panels with <details>. These are buttons, as in every design
     here, so the server can send them open. -->
<template>
  <div>
    <div v-for="(panel, index) in panels" :key="index" class="kern-accordion">
      <component :is="`h${level}`">
        <button
          type="button"
          class="kern-accordion__header"
          :aria-expanded="!ready || open[index] ? 'true' : 'false'"
          :aria-controls="`${id}-${index}`"
          @click="$set(open, index, !open[index])"
        >
          <span class="kern-title kern-title--small">{{ panel.title }}</span>
        </button>
      </component>
      <div v-show="!ready || open[index]" :id="`${id}-${index}`" class="kern-accordion__body">
        <KernBasicContent :html="panel.html" />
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
