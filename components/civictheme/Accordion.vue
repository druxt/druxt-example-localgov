<template>
  <div :class="['ct-accordion', themeClass]">
    <div class="ct-accordion__content">
      <ul class="ct-accordion__panels">
        <li
          v-for="(panel, index) in panels"
          :key="index"
          class="ct-accordion__panels__panel"
          data-collapsible
          data-collapsible-duration="250"
          data-collapsible-trigger-wide
          :data-collapsible-collapsed="!ready || open[index] ? null : ''"
        >
          <component :is="`h${level}`" class="ct-accordion__panels__panel__header">
            <button
              :id="`${id}-${index}-header`"
              type="button"
              class="ct-accordion__panels__panel__header__button"
              data-collapsible-trigger
              :data-collapsible-trigger-collapsed="!ready || open[index] ? null : ''"
              :aria-expanded="!ready || open[index] ? 'true' : 'false'"
              :aria-controls="`${id}-${index}`"
              @click="$set(open, index, !open[index])"
            >
              {{ panel.title }}
              <CivicthemeIcon symbol="down-arrow-1" class="ct-collapsible__icon" />
            </button>
          </component>
          <div
            v-show="!ready || open[index]"
            :id="`${id}-${index}`"
            class="ct-accordion__panels__panel__content"
            role="region"
            :aria-labelledby="`${id}-${index}-header`"
            data-collapsible-panel
          >
            <CivicthemeBasicContent
              :theme="theme"
              :html="panel.html"
              class="ct-accordion__panels__panel__content__inner"
            />
          </div>
        </li>
      </ul>
    </div>
  </div>
</template>

<script>
import panels from '~/mixins/panels'

export default {
  mixins: [panels],
  props: {
    /** Names the panels on the page, so it is one no other accordion has. */
    id: { type: String, required: true },
    level: { type: Number, default: 3 },
    panels: { type: Array, default: () => [] },
  },
  data: () => ({ open: {} }),
}
</script>
