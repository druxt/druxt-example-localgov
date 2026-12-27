<template>
  <div :class="['ct-tabs', themeClass]">
    <ul
      class="ct-item-list ct-item-list--horizontal ct-item-list--regular ct-item-list--no-gap ct-tabs__links"
      role="tablist"
    >
      <li
        v-for="(panel, index) in panels"
        :key="index"
        class="ct-item-list__item"
        role="presentation"
      >
        <a
          :id="`${id}-${index}-tab`"
          ref="tabs"
          :href="`#${id}-${index}`"
          role="tab"
          :class="['ct-link', themeClass, { 'ct-tabs__tab--selected': index === selected }]"
          :aria-selected="index === selected ? 'true' : 'false'"
          :aria-controls="`${id}-${index}`"
          :tabindex="index === selected ? 0 : -1"
          data-tabs-tab
          @click.prevent="selected = index"
          @keydown.right.prevent="move(1)"
          @keydown.left.prevent="move(-1)"
          ><span class="ct-text-icon__text">{{ panel.title }}</span></a
        >
      </li>
    </ul>
    <div class="ct-tabs__panels">
      <div
        v-for="(panel, index) in panels"
        v-show="!ready || index === selected"
        :id="`${id}-${index}`"
        :key="index"
        :class="['ct-tabs__panels__panel', { 'ct-tabs__panel--selected': !ready || index === selected }]"
        role="tabpanel"
        tabindex="0"
        :aria-labelledby="`${id}-${index}-tab`"
      >
        <CivicthemeBasicContent :theme="theme" :html="panel.html" />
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
    panels: { type: Array, default: () => [] },
  },
  data: () => ({ selected: 0 }),
  methods: {
    move(by) {
      this.selected = (this.selected + by + this.panels.length) % this.panels.length
      this.$refs.tabs[this.selected].focus()
    },
  },
}
</script>
