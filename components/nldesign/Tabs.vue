<template>
  <div class="localgov-nldesign-tabs">
    <ul role="tablist">
      <li v-for="(panel, index) in panels" :key="index" role="presentation">
        <a
          :id="`${id}-${index}-tab`"
          ref="tabs"
          :href="`#${id}-${index}`"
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
      class="localgov-nldesign-tabs__panel"
      role="tabpanel"
      tabindex="0"
      :aria-labelledby="`${id}-${index}-tab`"
    >
      <NldesignBasicContent :html="panel.html" />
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
