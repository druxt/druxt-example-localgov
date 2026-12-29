<template>
  <div class="usa-accordion usa-accordion--bordered">
    <template v-for="(panel, index) in panels">
      <component :is="`h${level}`" :key="`${index}-heading`" class="usa-accordion__heading">
        <button
          type="button"
          class="usa-accordion__button"
          :aria-expanded="!ready || open[index] ? 'true' : 'false'"
          :aria-controls="`${id}-${index}`"
          @click="$set(open, index, !open[index])"
        >
          {{ panel.title }}
        </button>
      </component>
      <div
        v-show="!ready || open[index]"
        :id="`${id}-${index}`"
        :key="index"
        class="usa-accordion__content"
      >
        <UswdsBasicContent :html="panel.html" />
      </div>
    </template>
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
