<!-- The kit has no tabs, so these are its row of joined buttons. -->
<template>
  <div>
    <ul class="usa-button-group usa-button-group--segmented" role="tablist">
      <li
        v-for="(panel, index) in panels"
        :key="index"
        class="usa-button-group__item"
        role="presentation"
      >
        <a
          :id="`${id}-${index}-tab`"
          ref="tabs"
          :href="`#${id}-${index}`"
          :class="['usa-button', { 'usa-button--outline': index !== selected }]"
          role="tab"
          :aria-selected="index === selected ? 'true' : 'false'"
          :aria-controls="`${id}-${index}`"
          :tabindex="index === selected ? 0 : -1"
          @click.prevent="selected = index"
          @keydown.right.prevent="move(1)"
          @keydown.left.prevent="move(-1)"
          >{{ panel.title }}</a
        >
      </li>
    </ul>
    <div
      v-for="(panel, index) in panels"
      v-show="!ready || index === selected"
      :id="`${id}-${index}`"
      :key="index"
      class="localgov-uswds-panel"
      role="tabpanel"
      tabindex="0"
      :aria-labelledby="`${id}-${index}-tab`"
    >
      <UswdsBasicContent :html="panel.html" />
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
